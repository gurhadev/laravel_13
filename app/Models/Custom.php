<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Custom extends Model
{

public function user()
    {
        return $this->belongsTo(User::class);
    }

protected $table = 'customs';
    protected $fillable = [
        'user_id',
        'title',
        'content',
    ];
}
