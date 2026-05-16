<?php

use Illuminate\Support\Facades\Broadcast;
use App\Models\Custom;
use App\Models\User;

Broadcast::channel('App.Models.User.{id}', function ($user, $id) {
    return (int) $user->id === (int) $id;
});

Broadcast::channel('custom.{id}', function (User $user, string $id) {
    return $user->id === Custom::findOrNew($id)->user_id;
});
