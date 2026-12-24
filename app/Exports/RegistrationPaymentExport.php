<?php

namespace App\Exports;

use App\Models\RegistrationPayment;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class RegistrationPaymentExport implements FromCollection, WithHeadings, WithMapping
{
    public function collection(): Collection
    {
        return RegistrationPayment::latest()->get();
    }

    public function headings(): array
    {
        return [
            'Client ID',
            'Client Name',
            'Month',
            'Joining Date',
            'Brand Name',
            'Domain Agent',
            'Domain Cost',
            'Hosting Agent',
            'Hosting Cost',
            'Validity Duration',
            'Expiry Date',
            'Total Amount',
            'Entry Date',
        ];
    }

    public function map($registrationPayment): array
    {
        return [
            $registrationPayment->client_id,
            $registrationPayment->client_name,
            $registrationPayment->month,
            $registrationPayment->joining_date?->format('Y-m-d'),
            $registrationPayment->brand_name,
            $registrationPayment->domain_agent,
            $registrationPayment->domain_cost,
            $registrationPayment->hosting_agent,
            $registrationPayment->hosting_cost,
            $registrationPayment->validity_duration,
            $registrationPayment->expiry_date?->format('Y-m-d'),
            $registrationPayment->total_amount,
            $registrationPayment->entry_date?->format('Y-m-d'),
        ];
    }
}