<?php

namespace App\Http\Controllers;

use App\Models\AccessInfo;
use App\Models\MasterSheet;
use App\Models\RegistrationPayment;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TrashController extends Controller
{
    private function authorizeTrash(): void
    {
        abort_unless(
            auth()->user()->hasAnyRole(['Super Admin', 'Developer']),
            403
        );
    }

    public function index(Request $request): Response
    {
        $this->authorizeTrash();

        $module = $request->input('module');
        $search = $request->input('search');

        $masterSheets = collect();
        $registrations = collect();
        $accessInfos = collect();

        if (!$module || $module === 'Master Sheet') {
            $masterSheets = MasterSheet::onlyTrashed()
                ->when($search, function ($query, $search) {
                    $query->where(function ($q) use ($search) {
                        $q->where('df_id', 'like', "%{$search}%")
                            ->orWhere('client_name', 'like', "%{$search}%")
                            ->orWhere('brand_name', 'like', "%{$search}%");
                    });
                })
                ->latest('deleted_at')
                ->get()
                ->map(fn($item) => [
                    'id' => $item->id,
                    'module' => 'Master Sheet',
                    'title' => $item->brand_name,
                    'identifier' => $item->df_id,
                    'deleted_at' => $item->deleted_at?->timezone('Asia/Dhaka')->format('d M Y, h:i A'),
                ]);
        }

        if (!$module || $module === 'Registration & Payment') {
            $registrations = RegistrationPayment::onlyTrashed()
                ->when($search, function ($query, $search) {
                    $query->where(function ($q) use ($search) {
                        $q->where('client_id', 'like', "%{$search}%")
                            ->orWhere('client_name', 'like', "%{$search}%")
                            ->orWhere('brand_name', 'like', "%{$search}%");
                    });
                })
                ->latest('deleted_at')
                ->get()
                ->map(fn($item) => [
                    'id' => $item->id,
                    'module' => 'Registration & Payment',
                    'title' => $item->client_name,
                    'identifier' => $item->client_id,
                    'deleted_at' => $item->deleted_at?->timezone('Asia/Dhaka')->format('d M Y, h:i A'),
                ]);
        }

        if (!$module || $module === 'Access Info') {
            $accessInfos = AccessInfo::onlyTrashed()
                ->with('masterSheet:id,df_id,brand_name')
                ->when($search, function ($query, $search) {
                    $query->whereHas('masterSheet', function ($q) use ($search) {
                        $q->where('df_id', 'like', "%{$search}%")
                            ->orWhere('brand_name', 'like', "%{$search}%");
                    });
                })
                ->latest('deleted_at')
                ->get()
                ->map(fn($item) => [
                    'id' => $item->id,
                    'module' => 'Access Info',
                    'title' => $item->masterSheet?->brand_name ?? 'Unknown',
                    'identifier' => $item->masterSheet?->df_id ?? 'N/A',
                    'deleted_at' => $item->deleted_at?->timezone('Asia/Dhaka')->format('d M Y, h:i A'),
                ]);
        }

        $items = $masterSheets
            ->concat($registrations)
            ->concat($accessInfos)
            ->sortByDesc('deleted_at')
            ->values();

        return Inertia::render('trash/index', [
            'items' => $items,
            'filters' => [
                'search' => $search,
                'module' => $module,
            ],
            'counts' => [
                'master_sheets' => MasterSheet::onlyTrashed()->count(),
                'registrations' => RegistrationPayment::onlyTrashed()->count(),
                'access_infos' => AccessInfo::onlyTrashed()->count(),
                'total' => MasterSheet::onlyTrashed()->count()
                    + RegistrationPayment::onlyTrashed()->count()
                    + AccessInfo::onlyTrashed()->count(),
            ],
        ]);
    }


    public function restore(string $module, int $id)
    {
        $this->authorizeTrash();

        $model = match ($module) {
            'master-sheet' => MasterSheet::onlyTrashed()->findOrFail($id),
            'registration-payment' => RegistrationPayment::onlyTrashed()->findOrFail($id),
            'access-info' => AccessInfo::onlyTrashed()->findOrFail($id),
            default => abort(404),
        };

        $model->restore();

        return back()->with('success', 'Record restored successfully.');
    }

    public function forceDelete(string $module, int $id)
    {
        $this->authorizeTrash();

        $model = match ($module) {
            'master-sheet' => MasterSheet::onlyTrashed()->findOrFail($id),
            'registration-payment' => RegistrationPayment::onlyTrashed()->findOrFail($id),
            'access-info' => AccessInfo::onlyTrashed()->findOrFail($id),
            default => abort(404),
        };

        $model->forceDelete();

        return back()->with('success', 'Record permanently deleted.');
    }
}
