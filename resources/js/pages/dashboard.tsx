import { Head } from '@inertiajs/react';
import {
    Users,
    FileSpreadsheet,
    CreditCard,
    KeyRound,
    Activity,
    TrendingUp,
    Clock,
    ArrowUpRight,
    BarChart3,
    ShieldCheck,
} from 'lucide-react';
import { dashboard } from '@/routes';

interface Stats {
    total_users: number;
    master_sheets: number;
    registrations: number;
    access_infos: number;
    total_activities: number;
}

interface ActivityTrend {
    date: string;
    count: number;
}

interface ModuleStat {
    module: string;
    total: number;
}

interface RecentActivity {
    id: number;
    user_name: string;
    module: string;
    action: string;
    description: string | null;
    created_at: string;
}

interface DashboardProps {
    stats: Stats;
    activityTrend: ActivityTrend[];
    moduleStats: ModuleStat[];
    recentActivities: RecentActivity[];
}

const statCards = [
    {
        key: 'total_users',
        title: 'Total Users',
        icon: Users,
        description: 'Registered system users',
    },
    {
        key: 'master_sheets',
        title: 'Master Sheets',
        icon: FileSpreadsheet,
        description: 'Total master records',
    },
    {
        key: 'registrations',
        title: 'Registration & Payment',
        icon: CreditCard,
        description: 'Registration records',
    },
    {
        key: 'access_infos',
        title: 'Access Info',
        icon: KeyRound,
        description: 'Saved access records',
    },
] as const;

export default function Dashboard({
    stats,
    activityTrend,
    moduleStats,
    recentActivities,
}: DashboardProps) {
    const maxActivity = Math.max(
        ...activityTrend.map((item) => item.count),
        1,
    );

    const chartPoints = activityTrend
        .map((item, index) => {
            const x = 40 + index * (520 / Math.max(activityTrend.length - 1, 1));
            const y = 160 - (item.count / maxActivity) * 130;
            return `${x},${y}`;
        })
        .join(' ');

    const maxModuleActivity = Math.max(
        ...moduleStats.map((item) => item.total),
        1,
    );

    return (
        <>
            <Head title="Dashboard" />

            <div className="flex flex-1 flex-col gap-6 bg-orange-50/20 p-4 dark:bg-background md:p-6">
                {/* Welcome Header */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 p-6 text-white shadow-lg shadow-orange-200/50 dark:shadow-none md:p-8">
                    <div className="pointer-events-none absolute -right-10 -top-20 size-64 rounded-full border-[35px] border-white/10" />
                    <div className="pointer-events-none absolute -bottom-28 right-40 size-64 rounded-full bg-white/10 blur-2xl" />

                    <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                        <div>
                            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-medium">
                                <ShieldCheck className="size-4" />
                                Secure Management System
                            </div>

                            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                                Dashboard Overview
                            </h1>

                            <p className="mt-2 max-w-lg text-sm leading-6 text-orange-50">
                                Welcome to Banij Client Credentials. Manage
                                your client records, registrations and access
                                information from one place.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 self-start rounded-xl border border-white/20 bg-white/15 px-4 py-3 text-sm backdrop-blur-sm sm:self-center">
                            <Clock className="size-4" />
                            <span>Bangladesh Time</span>
                        </div>
                    </div>
                </div>

                {/* Statistics */}
                <div>
                    <div className="mb-4 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold tracking-tight">
                                System Overview
                            </h2>
                            <p className="mt-1 text-xs text-muted-foreground">
                                A quick summary of your system records
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {statCards.map((card) => {
                            const Icon = card.icon;

                            return (
                                <div
                                    key={card.key}
                                    className="group rounded-2xl border border-orange-100/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg hover:shadow-orange-100/60 dark:border-border dark:bg-card dark:hover:shadow-none"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex size-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition-colors group-hover:bg-orange-600 group-hover:text-white dark:bg-orange-500/10 dark:text-orange-400">
                                            <Icon className="size-5" />
                                        </div>

                                        <span className="text-xs font-medium text-muted-foreground">
                                            Overview
                                        </span>
                                    </div>

                                    <div className="mt-5">
                                        <p className="text-sm font-medium text-muted-foreground">
                                            {card.title}
                                        </p>

                                        <h3 className="mt-1 text-3xl font-bold tracking-tight tabular-nums">
                                            {stats[card.key].toLocaleString()}
                                        </h3>

                                        <p className="mt-2 text-xs text-muted-foreground">
                                            {card.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Total Activities */}
                <div className="relative overflow-hidden rounded-2xl border border-orange-100 bg-white p-5 shadow-sm dark:border-border dark:bg-card">
                    <div className="absolute -right-8 -top-12 size-40 rounded-full bg-orange-100/60 blur-2xl dark:bg-orange-500/10" />

                    <div className="relative flex items-center justify-between gap-4">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">
                                Total Activities
                            </p>

                            <h2 className="mt-2 text-3xl font-bold tracking-tight tabular-nums">
                                {stats.total_activities.toLocaleString()}
                            </h2>

                            <p className="mt-1 text-xs text-muted-foreground">
                                All recorded system activities
                            </p>
                        </div>

                        <div className="flex size-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400">
                            <Activity className="size-7" />
                        </div>
                    </div>
                </div>

                {/* Charts */}
                <div className="grid gap-6 xl:grid-cols-2">
                    {/* Activity Trend */}
                    <div className="rounded-2xl border border-orange-100/80 bg-white p-5 shadow-sm dark:border-border dark:bg-card">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h3 className="font-bold">Activity Trend</h3>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Last 7 days activity overview
                                </p>
                            </div>

                            <div className="flex size-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400">
                                <TrendingUp className="size-5" />
                            </div>
                        </div>

                        {activityTrend.length > 0 ? (
                            <div className="w-full overflow-hidden">
                                <svg
                                    viewBox="0 0 580 205"
                                    className="w-full"
                                    role="img"
                                    aria-label="Activity trend for the last seven days"
                                >
                                    {[30, 70, 110, 150].map((y) => (
                                        <line
                                            key={y}
                                            x1="35"
                                            y1={y}
                                            x2="560"
                                            y2={y}
                                            stroke="currentColor"
                                            strokeOpacity="0.10"
                                            strokeDasharray="4 5"
                                        />
                                    ))}

                                    <polyline
                                        points={chartPoints}
                                        fill="none"
                                        stroke="#f36b0a"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />

                                    {activityTrend.map((item, index) => {
                                        const x = 40 + index * (
                                            520 / Math.max(activityTrend.length - 1, 1)
                                        );
                                        const y = 160 - (
                                            item.count / maxActivity
                                        ) * 130;

                                        return (
                                            <g key={item.date}>
                                                <circle
                                                    cx={x}
                                                    cy={y}
                                                    r="5"
                                                    fill="#f36b0a"
                                                    stroke="white"
                                                    strokeWidth="2"
                                                />
                                                <text
                                                    x={x}
                                                    y="190"
                                                    textAnchor="middle"
                                                    fontSize="11"
                                                    fill="currentColor"
                                                    opacity="0.6"
                                                >
                                                    {item.date}
                                                </text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>
                        ) : (
                            <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
                                No activity data available yet.
                            </div>
                        )}

                        <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                            <span className="size-2 rounded-full bg-orange-500" />
                            Daily activities
                        </div>
                    </div>

                    {/* Module Statistics */}
                    <div className="rounded-2xl border border-orange-100/80 bg-white p-5 shadow-sm dark:border-border dark:bg-card">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h3 className="font-bold">Module Statistics</h3>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Activity distribution by module
                                </p>
                            </div>

                            <div className="flex size-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400">
                                <BarChart3 className="size-5" />
                            </div>
                        </div>

                        {moduleStats.length > 0 ? (
                            <div className="space-y-5">
                                {moduleStats.map((item) => (
                                    <div key={item.module}>
                                        <div className="mb-2 flex items-center justify-between gap-3">
                                            <span className="text-sm font-medium">
                                                {item.module}
                                            </span>

                                            <span className="text-sm font-bold tabular-nums">
                                                {item.total.toLocaleString()}
                                            </span>
                                        </div>

                                        <div className="h-2.5 overflow-hidden rounded-full bg-orange-50 dark:bg-muted">
                                            <div
                                                className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-500"
                                                style={{
                                                    width: `${(item.total / maxModuleActivity) * 100}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
                                No activity data available yet.
                            </div>
                        )}
                    </div>
                </div>

                {/* Recent Activities */}
                <div className="overflow-hidden rounded-2xl border border-orange-100/80 bg-white shadow-sm dark:border-border dark:bg-card">
                    <div className="flex flex-col justify-between gap-3 border-b border-orange-100/70 p-5 dark:border-border sm:flex-row sm:items-center">
                        <div>
                            <h3 className="font-bold">Recent Activity Logs</h3>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Latest 10 activities across all modules
                            </p>
                        </div>

                        <a
                            href="/activity-logs"
                            className="inline-flex items-center gap-2 self-start rounded-lg bg-orange-50 px-3 py-2 text-sm font-semibold text-orange-600 transition-colors hover:bg-orange-100 dark:bg-orange-500/10 dark:text-orange-400 dark:hover:bg-orange-500/20"
                        >
                            View All
                            <ArrowUpRight className="size-4" />
                        </a>
                    </div>

                    {recentActivities.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-orange-50/70 text-xs text-slate-500 dark:bg-muted/40 dark:text-muted-foreground">
                                    <tr>
                                        <th className="px-5 py-3 font-semibold">User</th>
                                        <th className="px-5 py-3 font-semibold">Module</th>
                                        <th className="px-5 py-3 font-semibold">Action</th>
                                        <th className="px-5 py-3 font-semibold">Description</th>
                                        <th className="whitespace-nowrap px-5 py-3 font-semibold">Date & Time</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-orange-50 dark:divide-border">
                                    {recentActivities.map((activity) => (
                                        <tr
                                            key={activity.id}
                                            className="transition-colors hover:bg-orange-50/40 dark:hover:bg-muted/30"
                                        >
                                            <td className="whitespace-nowrap px-5 py-4 font-medium">
                                                {activity.user_name}
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4">
                                                <span className="rounded-md bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-700 dark:bg-orange-500/10 dark:text-orange-400">
                                                    {activity.module}
                                                </span>
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4">
                                                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium capitalize text-slate-700 dark:bg-muted dark:text-muted-foreground">
                                                    {activity.action.replaceAll('_', ' ')}
                                                </span>
                                            </td>

                                            <td className="max-w-xs px-5 py-4 text-muted-foreground">
                                                <span className="line-clamp-2">
                                                    {activity.description || '—'}
                                                </span>
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4 text-xs text-muted-foreground">
                                                {activity.created_at}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="p-10 text-center text-sm text-muted-foreground">
                            No activity logs found.
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
