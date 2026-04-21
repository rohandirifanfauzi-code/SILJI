<?php

namespace App\Support;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Resources\Json\JsonResource;

trait ApiResponse
{
    protected function successResponse(mixed $data = null, string $message = 'OK', int $status = 200): JsonResponse
    {
        if ($data instanceof AnonymousResourceCollection || $data instanceof JsonResource) {
            $resolved = $data->response()->getData(true);

            if (array_key_exists('data', $resolved)) {
                return response()->json([
                    'success' => true,
                    'message' => $message,
                    'data' => [
                        'data' => $resolved['data'],
                        'links' => $resolved['links'] ?? null,
                        'meta' => $resolved['meta'] ?? null,
                    ],
                ], $status);
            }

            return response()->json([
                'success' => true,
                'message' => $message,
                'data' => $resolved,
            ], $status);
        }

        return response()->json([
            'success' => true,
            'message' => $message,
            'data' => $data ?? (object) [],
        ], $status);
    }

    protected function errorResponse(string $message, mixed $data = null, int $status = 400): JsonResponse
    {
        return response()->json([
            'success' => false,
            'message' => $message,
            'data' => $data ?? (object) [],
        ], $status);
    }
}
