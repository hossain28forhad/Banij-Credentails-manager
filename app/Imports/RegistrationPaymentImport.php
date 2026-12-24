<?php

namespace App\Imports;

use App\Models\RegistrationPayment;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use PhpOffice\PhpSpreadsheet\Shared\Date;
use Carbon\Carbon;

class RegistrationPaymentImport implements ToCollection, WithHeadingRow
{
    public function collection(Collection $rows): void
    {
        $importedClientIds = [];

        foreach ($rows as $row) {
            $clientId = trim((string) ($row['client_id'] ?? ''));

            if ($clientId === '') {
                continue;
            }

            // Skip duplicate IDs within the Excel file
            if (in_array($clientId, $importedClientIds, true)) {
                continue;
            }

            // Skip IDs already present in database, including soft-deleted records
            if (
                RegistrationPayment::withTrashed()
                    ->where('client_id', $clientId)
                    ->exists()
            ) {
                continue;
            }

            RegistrationPayment::create([
                'client_id' => $clientId,
                'client_name' => $row['client_name'],
                'month' => $row['month'],
                'joining_date' => $this->formatDate($row['joining_date']),
                'brand_name' => $row['brand_name'],
                'domain_agent' => $row['domain_agent'] ?? null,
                'domain_cost' => $row['domain_cost'] ?? 0,
                'hosting_agent' => $row['hosting_agent'] ?? null,
                'hosting_cost' => $row['hosting_cost'] ?? 0,
                'validity_duration' => $row['validity_duration'],
                'expiry_date' => $this->formatDate($row['expiry_date']),
                'total_amount' => $row['total_amount'] ?? 0,
                'entry_date' => $this->formatDate($row['entry_date']),
            ]);

            $importedClientIds[] = $clientId;
        }
    }

    private function formatDate($value): ?string
    {
        if (empty($value)) {
            return null;
        }

        if (is_numeric($value)) {
            return Date::excelToDateTimeObject($value)->format('Y-m-d');
        }

        return Carbon::parse($value)->format('Y-m-d');
    }
}
