<?php

namespace App\Http\Controllers;

use App\Models\AccessInfo;
use App\Models\ActivityLog;
use App\Models\MasterSheet;
use App\Models\RegistrationPayment;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $today = Carbon::now('Asia/Dhaka')->startOfDay();
        $startDate = $today->copy()->subDays(6);
        $startUtc = $startDate->copy()->utc();
        $endUtc = $today->copy()->endOfDay()->utc();

        $activities = ActivityLog::whereBetween('created_at', [
            $startUtc,
            $endUtc,
        ])->get(['created_at']);

        $activityTrend = collect(range(0, 6))->map(function ($day) use ($startDate, $activities) {
            $date = $startDate->copy()->addDays($day);

            return [
                'date' => $date->format('d M'),
                'count' => $activities->filter(
                    fn ($activity) => $activity->created_at
                        ->timezone('Asia/Dhaka')
                        ->isSameDay($date)
                )->count(),
            ];
        });

        $moduleStats = ActivityLog::query()
            ->select('module', DB::raw('COUNT(*) as total'))
            ->groupBy('module')
            ->orderByDesc('total')
            ->get()
            ->map(fn ($item) => [
                'module' => $item->module,
                'total' => (int) $item->total,
            ]);

        $recentActivities = ActivityLog::with('user:id,name')
            ->latest()
            ->take(10)
            ->get()
            ->map(fn ($activity) => [
                'id' => $activity->id,
                'user_name' => $activity->user_name ?? 'System',
                'module' => $activity->module,
                'action' => $activity->action,
                'description' => $activity->description,
                'created_at' => $activity->created_at
                    ->timezone('Asia/Dhaka')
                    ->format('d M Y, h:i:s A'),
            ]);

        return Inertia::render('dashboard', [
            'stats' => [
                'total_users' => User::count(),
                'master_sheets' => MasterSheet::count(),
                'registrations' => RegistrationPayment::count(),
                'access_infos' => AccessInfo::count(),
                'total_activities' => ActivityLog::count(),
            ],
            'activityTrend' => $activityTrend,
            'moduleStats' => $moduleStats,
            'recentActivities' => $recentActivities,
        ]);
    }
}

