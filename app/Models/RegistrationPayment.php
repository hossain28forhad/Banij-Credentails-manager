<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class RegistrationPayment extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'client_id',
        'client_name',
        'month',
        'joining_date',
        'brand_name',
        'domain_agent',
        'domain_cost',
        'hosting_agent',
        'hosting_cost',
        'validity_duration',
        'expiry_date',
        'total_amount',
        'entry_date',
    ];

    protected function casts(): array
    {
        return [
            'joining_date' => 'date:Y-m-d',
            'expiry_date' => 'date:Y-m-d',
            'entry_date' => 'date:Y-m-d',
            'domain_cost' => 'decimal:2',
            'hosting_cost' => 'decimal:2',
            'total_amount' => 'decimal:2',
        ];
    }
}
