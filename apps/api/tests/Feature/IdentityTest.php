<?php

namespace Tests\Feature;

use App\Modules\Identity\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

final class IdentityTest extends TestCase
{
    private bool $transactionStarted = false;

    protected function setUp(): void
    {
        parent::setUp();
        // No migrate:fresh or database truncation. Check the actual server database before any schema or data write.
        if (!app()->environment('testing') || DB::connection()->getDriverName() !== 'pgsql' ||
            DB::selectOne('select current_database() as name')->name !== 'al_riyada_control_test') {
            throw new \RuntimeException('Refusing identity tests outside the isolated PostgreSQL test database.');
        }
        $this->artisan('migrate', ['--force' => true])->assertSuccessful();
        DB::beginTransaction();
        $this->transactionStarted = true;
        config(['identity.enabled' => true, 'session.driver' => 'array', 'cache.default' => 'array']);
    }

    protected function tearDown(): void
    {
        if ($this->transactionStarted) DB::rollBack();
        parent::tearDown();
    }

    private function user(string $suffix, bool $grant = false): User
    {
        $org = DB::table('organizations')->insertGetId(['code' => 'test_'.$suffix, 'name' => 'Synthetic']);
        $user = new User(['name' => 'Synthetic', 'email' => $suffix.'@example.test', 'password' => Hash::make('Synthetic-pass-123')]);
        $user->organization_id = $org;
        $user->save();
        $user->refresh();
        if ($grant) {
            $role = DB::table('roles')->insertGetId(['organization_id' => $org, 'key' => 'reader', 'name' => 'Reader']);
            DB::table('permissions')->insertOrIgnore(['key' => 'identity.user.read']);
            DB::table('role_permissions')->insert(['role_id' => $role, 'permission_key' => 'identity.user.read']);
            DB::table('role_assignments')->insert(['organization_id' => $org, 'user_id' => $user->id, 'role_id' => $role]);
        }
        return $user;
    }

    private function asSession(User $user): self
    {
        return $this->actingAs($user, 'web')->withSession(['identity_version' => $user->session_version]);
    }

    public function test_disabled_pilot_and_guest_are_denied(): void
    {
        config(['identity.enabled' => false]);
        $this->getJson('/api/v1/auth/me')->assertNotFound();
        config(['identity.enabled' => true]);
        $this->getJson('/api/v1/auth/me')->assertUnauthorized();
    }

    public function test_login_and_profile_do_not_expose_credentials(): void
    {
        $user = $this->user('login');
        $this->postJson('/api/v1/auth/login', ['email' => $user->email, 'password' => 'incorrect'])->assertUnauthorized();
        $this->postJson('/api/v1/auth/login', ['email' => $user->email, 'password' => 'Synthetic-pass-123'])->assertOk();
        $this->assertAuthenticatedAs($user, 'web');
        $this->getJson('/api/v1/auth/me')->assertOk()->assertJsonPath('data.email', $user->email)->assertJsonMissingPath('data.password');
        $this->assertDatabaseHas('audit_events', ['actor_id' => $user->id, 'action' => 'identity.session.login']);
    }

    public function test_scoped_permissions_and_no_cross_organization_users(): void
    {
        $reader = $this->user('reader', true);
        $other = $this->user('other');
        $this->asSession($reader)->getJson('/api/v1/identity/users?organization_id='.$other->organization_id)
            ->assertOk()->assertJsonCount(1, 'data')->assertJsonPath('data.0.email', $reader->email)->assertJsonMissingPath('data.0.password');
        $this->getJson('/api/v1/identity/audit')->assertForbidden();
        DB::table('role_assignments')->where('user_id', $reader->id)->delete();
        $this->getJson('/api/v1/identity/users')->assertForbidden();
    }

    public function test_preferences_are_allowlisted_and_stale_sessions_rejected(): void
    {
        $user = $this->user('prefs');
        $prefs = ['theme' => 'dark', 'density' => 'compact', 'motion' => 'system', 'sidebarCollapsed' => false, 'searchHistory' => true, 'searchSuggestions' => true];
        $this->asSession($user)->patchJson('/api/v1/profile/preferences', ['preferences' => $prefs + ['admin' => true]])->assertUnprocessable();
        $this->patchJson('/api/v1/profile/preferences', ['preferences' => $prefs])->assertOk()->assertJsonPath('data.preferences.theme', 'dark');
        $this->assertSame('dark', $user->fresh()->preferences['theme']);
        $this->withSession(['identity_version' => 0])->getJson('/api/v1/auth/me')->assertUnauthorized();
    }

    public function test_password_change_and_logout(): void
    {
        $user = $this->user('password');
        $this->asSession($user)->postJson('/api/v1/profile/password', ['current_password' => 'wrong', 'password' => 'Another-pass-123', 'password_confirmation' => 'Another-pass-123'])->assertUnprocessable();
        $this->postJson('/api/v1/profile/password', ['current_password' => 'Synthetic-pass-123', 'password' => 'Another-pass-123', 'password_confirmation' => 'Another-pass-123'])->assertOk();
        $this->assertTrue(Hash::check('Another-pass-123', $user->fresh()->password));
        $this->assertSame(2, $user->fresh()->session_version);
        // Refresh the test guard, which retains a model instance across requests.
        $this->asSession($user->fresh())->postJson('/api/v1/auth/logout')->assertOk();
        $this->assertGuest('web');
    }
    public function test_disabled_accounts_and_organizations_cannot_continue(): void
    {
        $user = $this->user('inactive', true);
        $user->active = false;
        $user->save();
        $this->asSession($user)->getJson('/api/v1/auth/me')->assertUnauthorized();
        $user->active = true;
        $user->save();
        DB::table('organizations')->where('id', $user->organization_id)->update(['active' => false]);
        $this->asSession($user)->getJson('/api/v1/auth/me')->assertUnauthorized();
    }

    public function test_database_rejects_cross_organization_role_assignment(): void
    {
        $a = $this->user('grant_a', true);
        $b = $this->user('grant_b');
        $role = DB::table('roles')->where('organization_id', $a->organization_id)->value('id');
        // Nested transaction creates a PostgreSQL savepoint for the expected constraint failure.
        try {
            DB::transaction(fn () => DB::table('role_assignments')->insert([
                'organization_id' => $b->organization_id, 'user_id' => $b->id, 'role_id' => $role,
            ]));
            $this->fail('Cross-organization grant was accepted.');
        } catch (\Illuminate\Database\QueryException $exception) {
            $this->assertSame('23503', (string) $exception->getCode());
        }
    }
}
