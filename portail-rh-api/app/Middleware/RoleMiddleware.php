<?php

namespace App\Middleware;

use Closure;
use Illuminate\Http\Request;

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, string ...$roles)
    {
        /** @var \App\Models\Profile $profile */
        $profile = $request->get('_auth_profile');

        if (!$profile || !in_array($profile->role, $roles)) {
            return response()->json(['error' => 'Forbidden'], 403);
        }

        return $next($request);
    }
}
