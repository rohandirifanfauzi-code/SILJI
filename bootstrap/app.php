<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Auth\Access\AuthorizationException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias([
            'auth' => \App\Http\Middleware\Authenticate::class,
            'role' => \App\Http\Middleware\EnsureUserHasRole::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(fn ($request, $e) => $request->is('api/*'));

        $exceptions->render(function (ModelNotFoundException $exception, $request) {
            return response()->json([
                'success' => false,
                'message' => 'Data tidak ditemukan.',
                'data' => (object) [],
            ], 404);
        });

        $exceptions->render(function (AuthenticationException $exception, $request) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthenticated.',
                'data' => (object) [],
            ], 401);
        });

        $exceptions->render(function (AuthorizationException $exception, $request) {
            return response()->json([
                'success' => false,
                'message' => 'Forbidden.',
                'data' => (object) [],
            ], 403);
        });

        $exceptions->render(function (HttpExceptionInterface $exception, $request) {
            return response()->json([
                'success' => false,
                'message' => $exception->getMessage() ?: 'HTTP error.',
                'data' => (object) [],
            ], $exception->getStatusCode());
        });

        $exceptions->render(function (\Throwable $exception, $request) {
            return response()->json([
                'success' => false,
                'message' => config('app.debug')
                    ? $exception->getMessage()
                    : 'Terjadi kesalahan pada server.',
                'data' => (object) [],
            ], 500);
        });
    })->create();
