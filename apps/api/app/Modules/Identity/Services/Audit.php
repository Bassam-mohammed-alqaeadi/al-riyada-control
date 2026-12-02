<?php

namespace App\Modules\Identity\Services;

use App\Modules\Identity\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

final class Audit
{
    // Intentionally no free-form request payload, credentials, tokens or PII.
    public function record(User $actor, string $action): void
    {
        DB::table('audit_events')->insert([
            'organization_id' => $actor->organization_id,
            'actor_id' => $actor->id,
            'action' => $action,
            'occurred_at' => now(),
            'correlation_id' => (string) Str::uuid(),
        ]);
    }
}
