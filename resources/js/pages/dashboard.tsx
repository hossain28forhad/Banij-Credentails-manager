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
        color: 'blue',
        description: 'Registered system users',
    },
    {
        key: 'master_sheets',
        title: 'Master Sheets',
        icon: FileSpreadsheet,
        color: 'violet',
        description: 'Total master records',
    },
    {
        key: 'registrations',
        title: 'Registration & Payment',
        icon: CreditCard,
        color: 'emerald',
        description: 'Registration records',
    },
    {
        key: 'access_infos',
        title: 'Access Info',
        icon: KeyRound,
        color: 'amber',
        description: 'Saved access records',
    },
] as const;

const colorStyles = {
    blue: {
        icon: 'bg-blue-500/10 text-blue-500',
        border: 'border-blue-500/20',
    },
    violet: {
        icon: 'bg-violet-500/10 text-violet-500',
        border: 'border-violet-500/20',
    },
    emerald: {
        icon: 'bg-emerald-500/10 text-emerald-500',
        border: 'border-emerald-500/20',
    },
    amber: {
        icon: 'bg-amber-500/10 text-amber-500',
        border: 'border-amber-500/20',
    },
};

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

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Dashboard
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Overview of your system performance and activities.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-sm text-muted-foreground">
                        <Clock className="size-4" />
                        <span>Bangladesh Time</span>
                    </div>
                </div>

                {/* Statistics Cards */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((card) => {
                        const Icon = card.icon;
                        const styles = colorStyles[card.color];

                        return (
                            <div
                                key={card.key}
                                className={`rounded-xl border ${styles.border} bg-card p-5 shadow-sm transition-shadow hover:shadow-md`}
                            >
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-medium text-muted-foreground">
                                        {card.title}
                                    </p>
                                    <div className={`rounded-lg p-2.5 ${styles.icon}`}>
                                        <Icon className="size-5" />
                                    </div>
                                </div>

                                <div className="mt-4">
                                    <h2 className="text-3xl font-bold tracking-tight tabular-nums">
                                        {stats[card.key].toLocaleString()}
                                    </h2>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        {card.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Total Activity */}
                <div className="rounded-xl border bg-card p-5 shadow-sm">
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">
                                Total Activities
                            </p>
                            <h2 className="mt-2 text-3xl font-bold tabular-nums">
                                {stats.total_activities.toLocaleString()}
                            </h2>
                            <p className="mt-1 text-xs text-muted-foreground">
                                All recorded system activities
                            </p>
                        </div>

                        <div className="rounded-xl bg-primary/10 p-3 text-primary">
                            <Activity className="size-7" />
                        </div>
                    </div>
                </div>

                {/* Charts */}
                <div className="grid gap-6 xl:grid-cols-2">
                    {/* Activity Trend */}
                    <div className="rounded-xl border bg-card p-5 shadow-sm">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h3 className="font-semibold">
                                    Activity Trend
                                </h3>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Last 7 days activity overview
                                </p>
                            </div>
                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                <TrendingUp className="size-5" />
                            </div>
                        </div>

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
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="text-primary"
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
                                                fill="currentColor"
                                                className="text-primary"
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

                        <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                            <span className="size-2 rounded-full bg-primary" />
                            Daily activities
                        </div>
                    </div>

                    {/* Module Statistics */}
                    <div className="rounded-xl border bg-card p-5 shadow-sm">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h3 className="font-semibold">
                                    Module Statistics
                                </h3>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Activity distribution by module
                                </p>
                            </div>
                            <div className="rounded-lg bg-violet-500/10 p-2 text-violet-500">
                                <BarChart3 className="size-5" />
                            </div>
                        </div>

                        {moduleStats.length > 0 ? (
                            <div className="space-y-5">
                                {moduleStats.map((item, index) => (
                                    <div key={item.module}>
                                        <div className="mb-2 flex items-center justify-between gap-3">
                                            <span className="text-sm font-medium">
                                                {item.module}
                                            </span>
                                            <span className="text-sm font-semibold tabular-nums">
                                                {item.total.toLocaleString()}
                                            </span>
                                        </div>

                                        <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                                            <div
                                                className="h-full rounded-full bg-primary transition-all"
                                                style={{
                                                    width: `${(item.total / maxModuleActivity) * 100}%`,
                                                    opacity: 1 - index * 0.08,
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
                <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                    <div className="flex flex-col justify-between gap-3 border-b p-5 sm:flex-row sm:items-center">
                        <div>
                            <h3 className="font-semibold">
                                Recent Activity Logs
                            </h3>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Latest 10 activities across all modules
                            </p>
                        </div>

                        <a
                            href="/activity-logs"
                            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                        >
                            View All
                            <ArrowUpRight className="size-4" />
                        </a>
                    </div>

                    {recentActivities.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-muted/40 text-xs text-muted-foreground">
                                    <tr>
                                        <th className="px-5 py-3 font-medium">User</th>
                                        <th className="px-5 py-3 font-medium">Module</th>
                                        <th className="px-5 py-3 font-medium">Action</th>
                                        <th className="px-5 py-3 font-medium">Description</th>
                                        <th className="px-5 py-3 font-medium whitespace-nowrap">Date & Time</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y">
                                    {recentActivities.map((activity) => (
                                        <tr
                                            key={activity.id}
                                            className="transition-colors hover:bg-muted/30"
                                        >
                                            <td className="px-5 py-4 font-medium whitespace-nowrap">
                                                {activity.user_name}
                                            </td>

                                            <td className="px-5 py-4 whitespace-nowrap">
                                                <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                                                    {activity.module}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4 whitespace-nowrap">
                                                <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium">
                                                    {activity.action.replaceAll('_', ' ')}
                                                </span>
                                            </td>

                                            <td className="max-w-xs px-5 py-4 text-muted-foreground">
                                                <span className="line-clamp-2">
                                                    {activity.description || '—'}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4 text-xs text-muted-foreground whitespace-nowrap">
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
