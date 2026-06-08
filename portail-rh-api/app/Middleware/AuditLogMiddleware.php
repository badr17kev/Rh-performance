<?php

namespace App\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class AuditLogMiddleware
{
    private const LOGGED_METHODS = ['POST', 'PUT', 'PATCH', 'DELETE'];

    public function handle(Request $request, Closure $next)
    {
        $response = $next($request);

        if (!in_array($request->method(), self::LOGGED_METHODS)) {
            return $response;
        }

        /** @var \App\Models\Profile|null $profile */
        $profile = $request->get('_auth_profile');

        $entityType = null;
        if (preg_match('/api\/([a-z_]+)/i', $request->path(), $matches)) {
            $entityType = Str::studly(Str::singular($matches[1]));
        }

        $entityId = null;
        if (preg_match('/[a-f0-9-]{36}/i', $request->path(), $matches)) {
            $entityId = $matches[0];
        }

        try {
            DB::table('audit_log')->insert([
                'id'          => Str::uuid(),
                'user_id'     => $profile?->id,
                'action'      => $request->method() . ' ' . $request->path(),
                'entity_type' => $entityType,
                'entity_id'   => $entityId,
                'old_values'  => null,
                'new_values'  => json_encode($request->except(['password', 'token', '_auth_profile'])),
                'created_at'  => now(),
            ]);
        } catch (\Throwable) {
            // Ne jamais bloquer la réponse pour un log raté
        }

        return $response;
    }
}
