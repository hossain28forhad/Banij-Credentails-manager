<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\HasOne;

class MasterSheet extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'df_id',
        'client_name',
        'brand_name',
        'website_link',
        'client_email',
        'client_phone',
        'status',
    ];

    public function accessInfo(): HasOne
    {
        return $this->hasOne(AccessInfo::class);
    }
}
