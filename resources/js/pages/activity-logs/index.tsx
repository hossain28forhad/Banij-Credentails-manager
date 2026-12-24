import { Head, router } from '@inertiajs/react';
import { Search, RotateCcw, Activity } from 'lucide-react';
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

    return (
        <>
            <Head title="Activity Logs" />

            <div className="space-y-6 p-6">
                <div>
                    <h1 className="text-2xl font-bold">Activity Logs</h1>
                    <p className="text-sm text-muted-foreground">
                        Monitor all activities performed across the system.
                    </p>
                </div>

                <form onSubmit={handleSearch} className="space-y-3">
                    <div className="grid gap-3 md:grid-cols-3">
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search user, module or description..."
                            className="rounded-lg border bg-background px-4 py-2"
                        />

                        <select
                            value={module}
                            onChange={(e) => setModule(e.target.value)}
                            className="rounded-lg border bg-background px-3 py-2"
                        >
                            <option value="">All Modules</option>
                            {modules.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>

                        <select
                            value={action}
                            onChange={(e) => setAction(e.target.value)}
                            className="rounded-lg border bg-background px-3 py-2"
                        >
                            <option value="">All Actions</option>
                            {actions.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>

                        <select
                            value={userId}
                            onChange={(e) => setUserId(e.target.value)}
                            className="rounded-lg border bg-background px-3 py-2"
                        >
                            <option value="">All Users</option>
                            {users.map((user) => (
                                <option key={user.id} value={user.id}>
                                    {user.name}
                                </option>
                            ))}
                        </select>

                        <input
                            type="date"
                            value={dateFrom}
                            onChange={(e) => setDateFrom(e.target.value)}
                            className="rounded-lg border bg-background px-3 py-2"
                            aria-label="Date from"
                        />

                        <input
                            type="date"
                            value={dateTo}
                            onChange={(e) => setDateTo(e.target.value)}
                            className="rounded-lg border bg-background px-3 py-2"
                            aria-label="Date to"
                        />
                    </div>

                    <div className="flex gap-2">
                        <button
                            type="submit"
                            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground"
                        >
                            <Search size={18} />
                            Search
                        </button>

                        <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 hover:bg-muted"
                        >
                            <RotateCcw size={16} />
                            Reset
                        </button>
                    </div>
                </form>

                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted">
                            <tr>
                                <th className="p-4 text-left">User</th>
                                <th className="p-4 text-left">Module</th>
                                <th className="p-4 text-left">Action</th>
                                <th className="p-4 text-left">Description</th>
                                <th className="p-4 text-left">IP Address</th>
                                <th className="p-4 text-left">Date & Time</th>
                            </tr>
                        </thead>

                        <tbody>
                            {activityLogs.data.length > 0 ? (
                                activityLogs.data.map((item) => (
                                    <tr key={item.id} className="border-t">
                                        <td className="p-4">
                                            <div className="font-medium">
                                                {item.user_name || item.user?.name || 'Unknown'}
                                            </div>
                                            <div className="text-xs text-muted-foreground">
                                                {item.user?.email || ''}
                                            </div>
                                        </td>

                                        <td className="p-4">{item.module}</td>

                                        <td className="p-4">
                                            <span className="rounded-md bg-muted px-2 py-1 text-xs">
                                                {item.action}
                                            </span>
                                        </td>

                                        <td className="max-w-xs p-4">
                                            {item.description || '-'}
                                        </td>

                                        <td className="p-4">
                                            {item.ip_address || '-'}
                                        </td>

                                        <td className="whitespace-nowrap p-4">
                                            {new Date(item.created_at).toLocaleString('en-GB', {
                                                timeZone: 'Asia/Dhaka',
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                                second: '2-digit',
                                                hour12: true,
                                            })}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="p-10 text-center text-muted-foreground">
                                        <Activity className="mx-auto mb-2" size={28} />
                                        No activity logs found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-wrap justify-center gap-2">
                    {activityLogs.links.map((link, index) => (
                        <button
                            key={index}
                            disabled={!link.url}
                            onClick={() => link.url && router.visit(link.url)}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className={`rounded border px-3 py-2 text-sm ${
                                link.active
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-background'
                            }`}
                        />
                    ))}
                </div>
            </div>
        </>
    );
}
