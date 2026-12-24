<?php

namespace App\Http\Controllers;

use App\Models\RegistrationPayment;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use App\Exports\RegistrationPaymentExport;
use App\Imports\RegistrationPaymentImport;
use Maatwebsite\Excel\Facades\Excel;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Validation\Rule;


class RegistrationPaymentController extends Controller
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
        $search = $request->input('search');

        $registrationPayments = RegistrationPayment::query()
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('client_id', 'like', "%{$search}%")
                        ->orWhere('client_name', 'like', "%{$search}%")
                        ->orWhere('brand_name', 'like', "%{$search}%")
                        ->orWhere('month', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('registration-payments/index', [
            'registrationPayments' => $registrationPayments,
            'filters' => [
                'search' => $search,
            ],
            'canManage' => auth()->user()->hasAnyRole([
                'Super Admin',
                'Developer',
            ]),
        ]);
    }

    public function create(): Response
    {
        $this->authorizeManage();

        return Inertia::render('registration-payments/create');
    }

    public function store(Request $request): RedirectResponse
    {
        $this->authorizeManage();

        $validated = $request->validate([
            'client_id' => [
                'required',
                'string',
                'max:255',
                Rule::unique('registration_payments', 'client_id'),
            ],
            'client_name' => ['required', 'string', 'max:255'],
            'month' => ['required', 'string', 'max:100'],
            'joining_date' => ['required', 'date'],
            'brand_name' => ['required', 'string', 'max:255'],
            'domain_agent' => ['nullable', 'string', 'max:255'],
            'domain_cost' => ['required', 'numeric', 'min:0'],
            'hosting_agent' => ['nullable', 'string', 'max:255'],
            'hosting_cost' => ['required', 'numeric', 'min:0'],
            'validity_duration' => ['required', 'string', 'max:255'],
            'expiry_date' => ['required', 'date'],
            'total_amount' => ['required', 'numeric', 'min:0'],
            'entry_date' => ['required', 'date'],
        ]);

        RegistrationPayment::create($validated);

        return redirect()
            ->route('registration-payments.index')
            ->with('success', 'Registration & Payment record created successfully.');
    }

    public function show(RegistrationPayment $registrationPayment): Response
    {
        return Inertia::render('registration-payments/show', [
            'registrationPayment' => $registrationPayment,
            'canManage' => auth()->user()->hasAnyRole([
                'Super Admin',
                'Developer',
            ]),
        ]);
    }

    public function edit(RegistrationPayment $registrationPayment): Response
    {
        $this->authorizeManage();

        return Inertia::render('registration-payments/edit', [
            'registrationPayment' => $registrationPayment,
        ]);
    }

    public function update(
        Request $request,
        RegistrationPayment $registrationPayment
    ): RedirectResponse {
        $this->authorizeManage();

        $validated = $request->validate([
            'client_id' => [
                'required',
                'string',
                'max:255',
                Rule::unique('registration_payments', 'client_id')
                    ->ignore($registrationPayment->id),
            ],
            'client_name' => ['required', 'string', 'max:255'],
            'month' => ['required', 'string', 'max:100'],
            'joining_date' => ['required', 'date'],
            'brand_name' => ['required', 'string', 'max:255'],
            'domain_agent' => ['nullable', 'string', 'max:255'],
            'domain_cost' => ['required', 'numeric', 'min:0'],
            'hosting_agent' => ['nullable', 'string', 'max:255'],
            'hosting_cost' => ['required', 'numeric', 'min:0'],
            'validity_duration' => ['required', 'string', 'max:255'],
            'expiry_date' => ['required', 'date'],
            'total_amount' => ['required', 'numeric', 'min:0'],
            'entry_date' => ['required', 'date'],
        ]);

        $registrationPayment->update($validated);

        return redirect()
            ->route('registration-payments.index')
            ->with('success', 'Registration & Payment record updated successfully.');
    }

    public function destroy(
        RegistrationPayment $registrationPayment
    ): RedirectResponse {
        $this->authorizeManage();

        $registrationPayment->delete();

        return redirect()
            ->route('registration-payments.index')
            ->with('success', 'Registration & Payment record deleted successfully.');
    }


    public function exportExcel()
    {
        $this->authorizeManage();

        return Excel::download(
            new RegistrationPaymentExport(),
            'registration-payments.xlsx'
        );
    }

    // Import Excel file for Registration & Payment records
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
            new RegistrationPaymentImport(),
            $request->file('file')
        );

        return redirect()
            ->route('registration-payments.index')
            ->with('success', 'Excel file imported successfully.');
    }
    // Download PDF for a single Registration & Payment record
    public function downloadPdf(RegistrationPayment $registrationPayment)
    {
        $pdf = Pdf::loadView('exports.registration-payment-single', [
            'registrationPayment' => $registrationPayment,
        ])->setPaper('a4', 'portrait');

        return $pdf->download(
            'registration-payment-' . $registrationPayment->client_id . '.pdf'
        );
    }
}
