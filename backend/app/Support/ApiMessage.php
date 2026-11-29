<?php

namespace App\Support;

use Illuminate\Http\Request;

class ApiMessage
{
    public static function text(Request $request, string $id, string $en): string
    {
        return strtolower(substr($request->header('Accept-Language', 'id'), 0, 2)) === 'en'
            ? $en
            : $id;
    }
}
