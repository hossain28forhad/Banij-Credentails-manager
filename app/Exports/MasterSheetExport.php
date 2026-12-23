<?php

namespace App\Exports;

use App\Models\MasterSheet;
use Illuminate\Database\Eloquent\Builder;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;


class MasterSheetExport implements FromCollection, WithHeadings, ShouldAutoSize
{
    public function __construct(
        private ?string $search = null,
        private ?string $status = null,
    ) {}

    public function collection()
    {
        return MasterSheet::query()
            ->when($this->search, function (Builder $query) {
                $search = $this->search;

                $query->where(function ($q) use ($search) {
                    $q->where('df_id', 'like', "%{$search}%")
                        ->orWhere('client_name', 'like', "%{$search}%")
                        ->orWhere('brand_name', 'like', "%{$search}%")
                        ->orWhere('client_email', 'like', "%{$search}%")
                        ->orWhere('client_phone', 'like', "%{$search}%");
                });
            })
            ->when(
                in_array($this->status, ['active', 'inactive'], true),
                fn (Builder $query) => $query->where('status', $this->status)
            )
            ->latest()
            ->get([
                'df_id',
                'client_name',
                'brand_name',
                'website_link',
                'client_email',
                'client_phone',
                'status',
                'created_at',
            ]);
    }

    public function headings(): array
    {
        return [
            'DF ID',
            'Client Name',
            'Brand Name',
            'Website Link',
            'Client Email',
            'Client Phone',
            'Status',
            'Created At',
        ];
    }
}
