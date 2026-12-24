<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AccessInfo extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'master_sheet_id',
        'domain_url',
        'domain_email',
        'domain_password',
        'hosting_email',
        'hosting_password',
        'website_url',
        'banij_login_url',
        'email',
        'password',
    ];

    protected function casts(): array
    {
        return [
            'domain_password' => 'encrypted',
            'hosting_password' => 'encrypted',
            'password' => 'encrypted',
        ];
    }

    public function masterSheet(): BelongsTo
    {
        return $this->belongsTo(MasterSheet::class);
    }
}
