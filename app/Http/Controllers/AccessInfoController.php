<?php

namespace App\Http\Controllers;

use App\Models\AccessInfo;
use App\Models\MasterSheet;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Barryvdh\DomPDF\Facade\Pdf;
use App\Services\ActivityLogger;

class AccessInfoController extends Controller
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

        $accessInfos = AccessInfo::select([
            'id',
            'master_sheet_id',
            'website_url',
            'created_at',
        ])
            ->with('masterSheet:id,df_id,brand_name,website_link')
            ->when($search, function ($query, $search) {
                $query->whereHas('masterSheet', function ($q) use ($search) {
                    $q->where('df_id', 'like', "%{$search}%")
                        ->orWhere('brand_name', 'like', "%{$search}%")
                        ->orWhere('website_link', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('access-infos/index', [
            'accessInfos' => $accessInfos,
            'filters' => ['search' => $search],
            'canManage' => auth()->user()->hasAnyRole([
                'Super Admin',
                'Developer',
            ]),
        ]);
    }

    public function create(): Response
    {
        $this->authorizeManage();

        $usedMasterSheetIds = AccessInfo::withTrashed()
            ->select('master_sheet_id');

        $masterSheets = MasterSheet::query()
            ->whereNotIn('id', $usedMasterSheetIds)
            ->orderBy('df_id')
            ->get([
                'id',
                'df_id',
                'brand_name',
                'website_link',
            ]);

        return Inertia::render('access-infos/create', [
            'masterSheets' => $masterSheets,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $this->authorizeManage();

        $validated = $request->validate([
            'master_sheet_id' => [
                'required',
                'exists:master_sheets,id',
                Rule::unique('access_infos', 'master_sheet_id'),
            ],
            'domain_url' => ['nullable', 'string', 'max:255'],
            'domain_email' => ['nullable', 'email', 'max:255'],
            'domain_password' => ['nullable', 'string'],
            'hosting_email' => ['nullable', 'email', 'max:255'],
            'hosting_password' => ['nullable', 'string'],
            'banij_login_url' => ['nullable', 'string', 'max:255'],
            'email' => ['nullable', 'email', 'max:255'],
            'password' => ['nullable', 'string'],
        ]);

        $masterSheet = MasterSheet::findOrFail(
            $validated['master_sheet_id']
        );

        $validated['website_url'] = $masterSheet->website_link;

        $accessInfo = AccessInfo::create($validated);

        ActivityLogger::log(
            'Access Info',
            'created',
            "Access Info created for DF ID: {$masterSheet->df_id}"
        );

        return redirect()
            ->route('access-info.index')
            ->with('success', 'Access Info created successfully.');
    }

    public function show(AccessInfo $accessInfo): Response
    {
        $accessInfo->load('masterSheet');

        $accessInfo->makeHidden([
            'domain_password',
            'hosting_password',
            'password',
        ]);

        return Inertia::render('access-infos/show', [
            'accessInfo' => $accessInfo,
            'canManage' => auth()->user()->hasAnyRole([
                'Super Admin',
                'Developer',
            ]),
        ]);
    }

    public function edit(AccessInfo $accessInfo): Response
    {
        $this->authorizeManage();

        $accessInfo->load('masterSheet');

        $usedMasterSheetIds = AccessInfo::withTrashed()
            ->where('id', '!=', $accessInfo->id)
            ->select('master_sheet_id');

        $masterSheets = MasterSheet::query()
            ->where(function ($query) use ($accessInfo, $usedMasterSheetIds) {
                $query->where('id', $accessInfo->master_sheet_id)
                    ->orWhereNotIn('id', $usedMasterSheetIds);
            })
            ->orderBy('df_id')
            ->get([
                'id',
                'df_id',
                'brand_name',
                'website_link',
            ]);

        return Inertia::render('access-infos/edit', [
            'accessInfo' => $accessInfo,
            'masterSheets' => $masterSheets,
        ]);
    }

    public function update(
        Request $request,
        AccessInfo $accessInfo
    ): RedirectResponse {
        $this->authorizeManage();

        $validated = $request->validate([
            'master_sheet_id' => [
                'required',
                'exists:master_sheets,id',
                Rule::unique('access_infos', 'master_sheet_id')
                    ->ignore($accessInfo->id),
            ],
            'domain_url' => ['nullable', 'string', 'max:255'],
            'domain_email' => ['nullable', 'email', 'max:255'],
            'domain_password' => ['nullable', 'string'],
            'hosting_email' => ['nullable', 'email', 'max:255'],
            'hosting_password' => ['nullable', 'string'],
            'banij_login_url' => ['nullable', 'string', 'max:255'],
            'email' => ['nullable', 'email', 'max:255'],
            'password' => ['nullable', 'string'],
        ]);

        $masterSheet = MasterSheet::findOrFail(
            $validated['master_sheet_id']
        );

        $validated['website_url'] = $masterSheet->website_link;

        foreach (['domain_password', 'hosting_password', 'password'] as $field) {
            if (empty($validated[$field])) {
                unset($validated[$field]);
            }
        }
        ActivityLogger::log(
            'Access Info',
            'updated',
            "Access Info updated for DF ID: {$masterSheet->df_id}"
        );

        return redirect()
            ->route('access-info.index')
            ->with('success', 'Access Info updated successfully.');
    }

    public function destroy(AccessInfo $accessInfo): RedirectResponse
    {
        $this->authorizeManage();

        $accessInfo->delete();

        ActivityLogger::log(
            'Access Info',
            'deleted',
            "Access Info deleted for DF ID: {$accessInfo->masterSheet->df_id}"
        );

        return redirect()
            ->route('access-info.index')
            ->with('success', 'Access Info deleted successfully.');
    }

    // Reveal Passwords
    public function revealPasswords(AccessInfo $accessInfo): \Illuminate\Http\JsonResponse
    {
        abort_unless(
            auth()->user()->hasAnyRole([
                'Super Admin',
                'Developer',
                'Executive',
            ]),
            403
        );

        ActivityLogger::log(
            'Access Info',
            'password_viewed',
            "Access Info passwords viewed for DF ID: {$accessInfo->masterSheet->df_id}"
        );
        return response()->json([
            'domain_password' => $accessInfo->domain_password,
            'hosting_password' => $accessInfo->hosting_password,
            'password' => $accessInfo->password,
        ]);
    }

    // Download PDF for a specific Access Info
    public function downloadPdf(AccessInfo $accessInfo)
    {
        abort_unless(
            auth()->user()->hasAnyRole([
                'Super Admin',
                'Developer',
                'Executive',
            ]),
            403
        );

        $accessInfo->load('masterSheet');

        $pdf = Pdf::loadView('pdf.access-info', [
            'accessInfo' => $accessInfo,
        ]);

        $dfId = $accessInfo->masterSheet->df_id ?? 'access-info';
        ActivityLogger::log(
            'Access Info',
            'pdf_downloaded',
            "Access Info PDF downloaded for DF ID: {$dfId}"
        );
        return $pdf->download("access-info-{$dfId}.pdf");
    }
}
