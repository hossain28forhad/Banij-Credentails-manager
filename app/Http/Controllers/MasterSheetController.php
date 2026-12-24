<?php

namespace App\Http\Controllers;

use App\Models\MasterSheet;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;
use App\Exports\MasterSheetExport;
use Maatwebsite\Excel\Facades\Excel;
use Barryvdh\DomPDF\Facade\Pdf;
use App\Imports\MasterSheetImport;
use App\Services\ActivityLogger;


class MasterSheetController extends Controller
{
    private function authorizeManage(): void
    {
        abort_unless(
            auth()->user()->hasAnyRole(['Super Admin', 'Developer']),
            403
        );
    }

    public function index(Request $request): Response
    {
        $query = MasterSheet::query();

        // Search
        if ($request->filled('search')) {
            $search = $request->search;

            $query->where(function ($q) use ($search) {
                $q->where('df_id', 'like', "%{$search}%")
                    ->orWhere('client_name', 'like', "%{$search}%")
                    ->orWhere('brand_name', 'like', "%{$search}%")
                    ->orWhere('client_email', 'like', "%{$search}%")
                    ->orWhere('client_phone', 'like', "%{$search}%");
            });
        }

        // Status Filter
        if ($request->filled('status') && in_array($request->status, ['active', 'inactive'])) {
            $query->where('status', $request->status);
        }

        // Pagination
        $masterSheets = $query
            ->latest()
            ->paginate($request->input('per_page', 10))
            ->withQueryString();

        return Inertia::render('master-sheets/index', [
            'masterSheets' => $masterSheets,
            'filters' => $request->only(['search', 'status', 'per_page']),
            'canManage' => auth()->user()->hasAnyRole([
                'Super Admin',
                'Developer',
            ]),
        ]);
    }

    public function create(): Response
    {
        $this->authorizeManage();

        return Inertia::render('master-sheets/create');
    }

    public function store(Request $request): RedirectResponse
    {
        $this->authorizeManage();

        $validated = $request->validate([
            'df_id' => ['required', 'string', 'max:255', 'unique:master_sheets,df_id'],
            'client_name' => ['required', 'string', 'max:255'],
            'brand_name' => ['required', 'string', 'max:255'],
            'website_link' => ['nullable', 'url', 'max:255'],
            'client_email' => ['nullable', 'email', 'max:255'],
            'client_phone' => ['nullable', 'string', 'max:30'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);

        $masterSheet = MasterSheet::create($validated);

        ActivityLogger::log(
            'Master Sheet',
            'created',
            "Master Sheet created: {$masterSheet->df_id} - {$masterSheet->brand_name}"
        );

        return redirect()
            ->route('master-sheets.index')
            ->with('success', 'Master Sheet created successfully.');
    }

    public function show(MasterSheet $masterSheet): Response
    {
        return Inertia::render('master-sheets/show', [
            'masterSheet' => $masterSheet,
            'canManage' => auth()->user()->hasAnyRole([
                'Super Admin',
                'Developer',
            ]),
        ]);
    }

    public function edit(MasterSheet $masterSheet): Response
    {
        $this->authorizeManage();

        return Inertia::render('master-sheets/edit', [
            'masterSheet' => $masterSheet,
        ]);
    }

    public function update(Request $request, MasterSheet $masterSheet): RedirectResponse
    {
        $this->authorizeManage();

        $validated = $request->validate([
            'df_id' => [
                'required',
                'string',
                'max:255',
                Rule::unique('master_sheets', 'df_id')->ignore($masterSheet->id),
            ],
            'client_name' => ['required', 'string', 'max:255'],
            'brand_name' => ['required', 'string', 'max:255'],
            'website_link' => ['nullable', 'url', 'max:255'],
            'client_email' => ['nullable', 'email', 'max:255'],
            'client_phone' => ['nullable', 'string', 'max:30'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);
        $masterSheet->update($validated);
        ActivityLogger::log(
            'Master Sheet',
            'updated',
            "Master Sheet updated: {$masterSheet->df_id} - {$masterSheet->brand_name}"
        );

        return redirect()
            ->route('master-sheets.show', $masterSheet)
            ->with('success', 'Master Sheet updated successfully.');
    }

    public function destroy(MasterSheet $masterSheet): RedirectResponse
    {
        $this->authorizeManage();

        $masterSheet->delete();

        ActivityLogger::log(
            'Master Sheet',
            'deleted',
            "Master Sheet moved to trash: {$masterSheet->df_id}"
        );

        return redirect()
            ->route('master-sheets.index')
            ->with('success', 'Master Sheet moved to trash.');
    }


    public function exportExcel(Request $request)
    {
        $search = $request->input('search');
        $status = $request->input('status');

        ActivityLogger::log(
            'Master Sheet',
            'excel_exported',
            'Master Sheet Excel file exported.'
        );
        return Excel::download(
            new MasterSheetExport($search, $status),
            'master-sheets.xlsx'
        );
    }

    // Export PDF
    public function exportPdf(Request $request)
    {
        $search = $request->input('search');
        $status = $request->input('status');

        $masterSheets = MasterSheet::query()
            ->when($search, function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('df_id', 'like', "%{$search}%")
                        ->orWhere('client_name', 'like', "%{$search}%")
                        ->orWhere('brand_name', 'like', "%{$search}%")
                        ->orWhere('client_email', 'like', "%{$search}%")
                        ->orWhere('client_phone', 'like', "%{$search}%");
                });
            })
            ->when(
                in_array($status, ['active', 'inactive'], true),
                fn($query) => $query->where('status', $status)
            )
            ->latest()
            ->get();

        ActivityLogger::log(
            'Master Sheet',
            'pdf_exported',
            'Master Sheet PDF file exported.'
        );

        $pdf = Pdf::loadView('exports.master-sheets', [
            'masterSheets' => $masterSheets,
        ])->setPaper('a4', 'landscape');

        return $pdf->download('master-sheets.pdf');
    }

    // Import Excel
    public function importExcel(Request $request): RedirectResponse
    {
        $this->authorizeManage();

        $request->validate([
            'file' => [
                'required',
                'file',
                'mimes:xlsx,xls,csv',
                'max:10240',
            ],
        ]);

        Excel::import(
            new MasterSheetImport(),
            $request->file('file')
        );

        ActivityLogger::log(
            'Master Sheet',
            'excel_imported',
            'Master Sheet Excel file imported.'
        );

        return redirect()
            ->route('master-sheets.index')
            ->with('success', 'Excel file imported successfully. Duplicate DF IDs were skipped.');
    }

    public function downloadPdf(MasterSheet $masterSheet)
    {
        $pdf = Pdf::loadView('exports.master-sheet-single', [
            'masterSheet' => $masterSheet,
        ])->setPaper('a4', 'portrait');

        ActivityLogger::log(
            'Master Sheet',
            'single_pdf_downloaded',
            "Master Sheet PDF downloaded: {$masterSheet->df_id}"
        );

        return $pdf->download(
            'master-sheet-' . $masterSheet->df_id . '.pdf'
        );
    }
}
