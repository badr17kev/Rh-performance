<?php

namespace App\Middleware;

use Closure;
use Illuminate\Http\Request;
use Firebase\JWT\JWT;
use Firebase\JWT\JWK;
use App\Models\Profile;

class SupabaseAuthMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        $token = $request->bearerToken();

        if (!$token) {
            return response()->json(['error' => 'Unauthenticated'], 401);
        }

        try {
            // Try ES256 via JWKS first (new Supabase signing)
            $decoded = $this->decodeWithJwks($token);
        } catch (\Throwable $e1) {
            try {
                // Fallback to HS256 legacy secret
                $decoded = JWT::decode(
                    $token,
                    new \Firebase\JWT\Key(env('SUPABASE_JWT_SECRET'), 'HS256')
                );
            } catch (\Throwable $e2) {
                return response()->json(['error' => 'Invalid token'], 401);
            }
        }

        $supabaseUuid = $decoded->sub ?? null;

        if (!$supabaseUuid) {
            return response()->json(['error' => 'Invalid token payload'], 401);
        }

        $profile = Profile::where('id', $supabaseUuid)->first();

        if (!$profile) {
            return response()->json(['error' => 'Profile not found'], 403);
        }

        $request->merge(['_auth_profile' => $profile]);
        $request->setUserResolver(fn() => $profile);

        return $next($request);
    }

    private function decodeWithJwks(string $token)
    {
        $supabaseUrl = env('SUPABASE_URL');
        $jwksUrl = $supabaseUrl . '/auth/v1/.well-known/jwks.json';

        // Cache JWKS for 1 hour to avoid fetching on every request
        $jwksJson = cache()->remember('supabase_jwks', 3600, function () use ($jwksUrl) {
            $response = file_get_contents($jwksUrl);
            return json_decode($response, true);
        });

        $keys = JWK::parseKeySet($jwksJson);

        return JWT::decode($token, $keys);
    }
}
