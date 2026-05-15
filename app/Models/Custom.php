<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Custom extends Model
{

protected $table = 'customs';
    protected $fillable = [
        'title',
        'content',
    ];
}
