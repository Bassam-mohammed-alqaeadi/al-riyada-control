<?php

use App\Modules\Identity\Controllers\OrganizationController;
use App\Modules\Identity\Controllers\AdministrationController;
use App\Modules\Identity\Controllers\ProfileController;
use App\Modules\Identity\Controllers\SessionController;
use App\Modules\Identity\Http\IdentityEnabled;
use App\Modules\Identity\Http\RequireActiveSession;
use Illuminate\Support\Facades\Route;

// Native Laravel web session and CSRF middleware; same-origin integration only.
Route::prefix('api/v1')->middleware([IdentityEnabled::class, 'throttle:60,1,identity-api'])->group(function (): void {
    Route::get('auth/csrf', [SessionController::class, 'csrf']);
    Route::post('auth/login', [SessionController::class, 'login'])->middleware('throttle:10,1,identity-login');
    Route::middleware(RequireActiveSession::class)->group(function (): void {
        Route::get('auth/me', [SessionController::class, 'me'])->name('identity.me');
        Route::post('auth/logout', [SessionController::class, 'logout'])->name('identity.logout');
        Route::patch('profile/preferences', [ProfileController::class, 'updatePreferences']);
        Route::post('profile/password', [ProfileController::class, 'changePassword'])->name('identity.password')->middleware('throttle:5,1,identity-password');
        Route::get('organization', [OrganizationController::class, 'show']);
        Route::get('identity/users', [OrganizationController::class, 'users']);
        Route::get('identity/roles', [OrganizationController::class, 'roles']);
        Route::get('identity/audit', [OrganizationController::class, 'audit']);
        Route::get('organization/branches', [OrganizationController::class, 'branches']);
        Route::get('identity/permissions', [OrganizationController::class, 'permissions']);
        Route::middleware('throttle:10,1,identity-admin')->group(function (): void {
            Route::patch('organization', [AdministrationController::class, 'updateOrganization']);
            Route::post('organization/branches', [AdministrationController::class, 'createBranch']);
            Route::patch('organization/branches/{branch}', [AdministrationController::class, 'updateBranch'])->where('branch', '[1-9][0-9]{0,17}');
            Route::post('identity/roles', [AdministrationController::class, 'createRole']);
            Route::patch('identity/roles/{role}', [AdministrationController::class, 'updateRole'])->where('role', '[1-9][0-9]{0,17}');
            Route::post('identity/users', [AdministrationController::class, 'createUser']);
            Route::patch('identity/users/{user}', [AdministrationController::class, 'updateUser'])->where('user', '[1-9][0-9]{0,17}');
        });
    });
});
