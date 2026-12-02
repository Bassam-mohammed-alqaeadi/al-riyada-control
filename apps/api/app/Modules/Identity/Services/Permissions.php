<?php

namespace App\Modules\Identity\Services;

use App\Modules\Identity\Models\User;
use Illuminate\Support\Facades\DB;

final class Permissions
{
    public const REGISTERED = ['organization.profile.read', 'identity.user.read', 'identity.role.read', 'identity.audit.read'];

    public function for(User $user): array
    {
        if (!$user->active || !DB::table('organizations')->where('id', $user->organization_id)->where('active', true)->exists()) {
            return [];
        }

        return DB::table('role_assignments as grants')
            ->join('role_permissions as rp', 'rp.role_id', '=', 'grants.role_id')
            ->where('grants.organization_id', $user->organization_id)
            ->where('grants.user_id', $user->id)
            ->whereIn('rp.permission_key', self::REGISTERED)
            ->distinct()->orderBy('rp.permission_key')->pluck('rp.permission_key')->all();
    }

    public function allows(User $user, string $permission): bool
    {
        return in_array($permission, $this->for($user), true);
    }
}
