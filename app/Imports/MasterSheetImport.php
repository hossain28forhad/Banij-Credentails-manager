<?php

namespace App\Imports;

use App\Models\MasterSheet;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class MasterSheetImport implements ToCollection, WithHeadingRow
{
    public function collection(Collection $rows): void
    {
        foreach ($rows as $row) {
            $dfId = trim($row['df_id'] ?? '');

            // Skip empty DF ID
            if ($dfId === '') {
                continue;
            }

            // Skip duplicate DF ID
            if (MasterSheet::where('df_id', $dfId)->exists()) {
                continue;
            }

            // Required fields
            $clientName = trim($row['client_name'] ?? '');
            $brandName = trim($row['brand_name'] ?? '');

            if ($clientName === '' || $brandName === '') {
                continue;
            }

            MasterSheet::create([
                'df_id' => $dfId,
                'client_name' => $clientName,
                'brand_name' => $brandName,
                'website_link' => $row['website_link'] ?? null,
                'client_email' => $row['client_email'] ?? null,
                'client_phone' => !empty($row['client_phone'])
                    ? trim($row['client_phone'])
                    : null,
                'status' => !empty($row['status'])
                    && strtolower(trim($row['status'])) === 'inactive'
                    ? 'inactive'
                    : 'active',
            ]);
        }
    }
}
