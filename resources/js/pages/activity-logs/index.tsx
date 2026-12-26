
import { Head, router } from '@inertiajs/react';
import {
    Search,
    RotateCcw,
    Activity,
    CalendarDays,
    UserRound,
    Globe,
    Clock3,
    Filter,
    ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';

interface ActivityLog {
    id: number;
    user_name: string | null;
    user?: {
        name: string;
        email: string;
    } | null;
    module: string;
    action: string;
    description: string | null;
    ip_address: string | null;
    created_at: string;
}

interface Props {
    activityLogs: {
        data: ActivityLog[];
        links: { url: string | null; label: string; active: boolean }[];
    };
    filters: {
        search: string | null;
        module: string | null;
        action: string | null;
        user_id: number | null;
        date_from: string | null;
        date_to: string | null;
    };
    modules: string[];
    actions: string[];
    users: { id: number; name: string }[];
}

export default function Index({
    activityLogs,
    filters,
    modules,
    actions,
    users,
}: Props) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [module, setModule] = useState(filters.module ?? '');
    const [action, setAction] = useState(filters.action ?? '');
    const [userId, setUserId] = useState(filters.user_id?.toString() ?? '');
    const [dateFrom, setDateFrom] = useState(filters.date_from ?? '');
    const [dateTo, setDateTo] = useState(filters.date_to ?? '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

        router.get(
            '/activity-logs',
            {
                search,
                module,
                action,
                user_id: userId,
                date_from: dateFrom,
                date_to: dateTo,
            },
            { preserveState: true, replace: true }
        );
    };

    const handleReset = () => {
        setSearch('');
        setModule('');
        setAction('');
        setUserId('');
        setDateFrom('');
        setDateTo('');

        router.get('/activity-logs', {}, {
            preserveState: true,
            replace: true,
        });
    };

    const formatDate = (date: string) =>
        new Date(date).toLocaleString('en-GB', {
            timeZone: 'Asia/Dhaka',
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
        });

    const inputClass =
        'w-full rounded-xl border border-orange-100 bg-white px-4 py-2.5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200';

    return (
        <>
            <Head title="Activity Logs" />

            <div className="min-h-screen space-y-6 bg-gray-50/70 p-4 md:p-6 dark:bg-gray-950">
                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-orange-600">
                            <ShieldCheck size={16} />
                            System Monitoring
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                            Activity Logs
                        </h1>

                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Monitor all activities performed across the system.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 self-start rounded-xl border border-orange-100 bg-orange-50 px-4 py-2.5 text-sm font-medium text-orange-700 dark:border-orange-900/40 dark:bg-orange-950/30 dark:text-orange-400">
                        <Activity size={18} />
                        {activityLogs.data.length} Records
                    </div>
                </div>

                {/* Search & Filters */}
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <div className="flex items-center gap-2 border-b border-gray-100 px-5 py-4 dark:border-gray-800">
                        <div className="rounded-lg bg-orange-100 p-2 text-orange-600 dark:bg-orange-950/50 dark:text-orange-400">
                            <Filter size={18} />
                        </div>
                        <div>
                            <h2 className="font-semibold text-gray-900 dark:text-white">
                                Filter Activity
                            </h2>
                            <p className="text-xs text-gray-500">
                                Find specific activities using filters.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSearch} className="space-y-4 p-5">
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Search
                                </label>
                                <div className="relative">
                                    <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={17} />
                                    <input
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Search user, module or description..."
                                        className={`${inputClass} pl-10`}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Module
                                </label>
                                <select
                                    value={module}
                                    onChange={(e) => setModule(e.target.value)}
                                    className={inputClass}
                                >
                                    <option value="">All Modules</option>
                                    {modules.map((item) => (
                                        <option key={item} value={item}>{item}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Action
                                </label>
                                <select
                                    value={action}
                                    onChange={(e) => setAction(e.target.value)}
                                    className={inputClass}
                                >
                                    <option value="">All Actions</option>
                                    {actions.map((item) => (
                                        <option key={item} value={item}>{item}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    User
                                </label>
                                <select
                                    value={userId}
                                    onChange={(e) => setUserId(e.target.value)}
                                    className={inputClass}
                                >
                                    <option value="">All Users</option>
                                    {users.map((user) => (
                                        <option key={user.id} value={user.id}>
                                            {user.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300">
                                    <CalendarDays size={15} className="text-orange-500" />
                                    Date From
                                </label>
                                <input
                                    type="date"
                                    value={dateFrom}
                                    onChange={(e) => setDateFrom(e.target.value)}
                                    className={inputClass}
                                    aria-label="Date from"
                                />
                            </div>

                            <div>
                                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300">
                                    <CalendarDays size={15} className="text-orange-500" />
                                    Date To
                                </label>
                                <input
                                    type="date"
                                    value={dateTo}
                                    onChange={(e) => setDateTo(e.target.value)}
                                    className={inputClass}
                                    aria-label="Date to"
                                />
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2 border-t border-gray-100 pt-4 dark:border-gray-800">
                            <button
                                type="submit"
                                className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700"
                            >
                                <Search size={17} />
                                Search
                            </button>

                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                            >
                                <RotateCcw size={16} />
                                Reset
                            </button>
                        </div>
                    </form>
                </div>

                {/* Activity Table */}
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-gray-800">
                        <div className="flex items-center gap-2">
                            <div className="rounded-lg bg-orange-100 p-2 text-orange-600 dark:bg-orange-950/50 dark:text-orange-400">
                                <Activity size={18} />
                            </div>
                            <div>
                                <h2 className="font-semibold text-gray-900 dark:text-white">
                                    Activity History
                                </h2>
                                <p className="text-xs text-gray-500">
                                    System activity records
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-orange-50/70 text-xs uppercase tracking-wider text-gray-600 dark:bg-gray-800/70 dark:text-gray-400">
                                <tr>
                                    <th className="px-5 py-4 font-semibold">User</th>
                                    <th className="px-5 py-4 font-semibold">Module</th>
                                    <th className="px-5 py-4 font-semibold">Action</th>
                                    <th className="px-5 py-4 font-semibold">Description</th>
                                    <th className="px-5 py-4 font-semibold">IP Address</th>
                                    <th className="px-5 py-4 font-semibold">Date & Time</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                {activityLogs.data.length > 0 ? (
                                    activityLogs.data.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="transition hover:bg-orange-50/40 dark:hover:bg-gray-800/40"
                                        >
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600 dark:bg-orange-950/50 dark:text-orange-400">
                                                        <UserRound size={17} />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <div className="font-semibold text-gray-800 dark:text-gray-200">
                                                            {item.user_name || item.user?.name || 'Unknown'}
                                                        </div>
                                                        <div className="text-xs text-gray-500">
                                                            {item.user?.email || ''}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4">
                                                <span className="rounded-lg bg-gray-100 px-2.5 py-1.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                                                    {item.module}
                                                </span>
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4">
                                                <span className="inline-flex rounded-lg bg-orange-100 px-2.5 py-1.5 text-xs font-semibold text-orange-700 dark:bg-orange-950/50 dark:text-orange-400">
                                                    {item.action}
                                                </span>
                                            </td>

                                            <td className="max-w-sm px-5 py-4 text-gray-600 dark:text-gray-400">
                                                {item.description || '-'}
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4">
                                                <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                                                    <Globe size={14} />
                                                    {item.ip_address || '-'}
                                                </span>
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4">
                                                <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                                                    <Clock3 size={14} className="text-orange-500" />
                                                    {formatDate(item.created_at)}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-5 py-16 text-center">
                                            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-500 dark:bg-orange-950/30">
                                                <Activity size={28} />
                                            </div>
                                            <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                                                No activity logs found
                                            </h3>
                                            <p className="mt-1 text-sm text-gray-500">
                                                Try changing your search or filter criteria.
                                            </p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {activityLogs.links.length > 3 && (
                        <div className="flex flex-wrap justify-center gap-2 border-t border-gray-100 px-5 py-4 dark:border-gray-800">
                            {activityLogs.links.map((link, index) => (
                                <button
                                    key={index}
                                    disabled={!link.url}
                                    onClick={() => link.url && router.visit(link.url)}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                                        link.active
                                            ? 'border-orange-600 bg-orange-600 text-white'
                                            : 'border-gray-200 bg-white text-gray-600 hover:border-orange-300 hover:bg-orange-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800'
                                    } disabled:cursor-not-allowed disabled:opacity-40`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
