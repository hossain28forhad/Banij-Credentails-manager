import { Head, router } from '@inertiajs/react';
import {
    Search,
    RotateCcw,
    Trash2,
    FileSpreadsheet,
    CreditCard,
    KeyRound,
    AlertTriangle,
    Archive,
    ShieldAlert,
    Clock3,
} from 'lucide-react';
import { useState } from 'react';

interface TrashItem {
    id: number;
    module: string;
    title: string;
    identifier: string;
    deleted_at: string;
}

interface Props {
    items: TrashItem[];
    filters: {
        search: string | null;
        module: string | null;
    };
    counts: {
        master_sheets: number;
        registrations: number;
        access_infos: number;
        total: number;
    };
}

const moduleOptions = [
    'Master Sheet',
    'Registration & Payment',
    'Access Info',
];

export default function Index({ items, filters, counts }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [module, setModule] = useState(filters.module ?? '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

        router.get(
            '/trash',
            { search, module },
            { preserveState: true, replace: true },
        );
    };

    const handleReset = () => {
        setSearch('');
        setModule('');

        router.get('/trash', {}, {
            preserveState: true,
            replace: true,
        });
    };

    const handleRestore = (item: TrashItem) => {
        if (!confirm(`Restore "${item.title}"?`)) return;

        const moduleSlug =
            item.module === 'Master Sheet'
                ? 'master-sheet'
                : item.module === 'Registration & Payment'
                    ? 'registration-payment'
                    : 'access-info';

        router.post(`/trash/${moduleSlug}/${item.id}/restore`);
    };

    const handlePermanentDelete = (item: TrashItem) => {
        if (
            !confirm(
                `Permanently delete "${item.title}"?\n\nThis action cannot be undone!`,
            )
        ) {
            return;
        }

        const moduleSlug =
            item.module === 'Master Sheet'
                ? 'master-sheet'
                : item.module === 'Registration & Payment'
                    ? 'registration-payment'
                    : 'access-info';

        router.delete(`/trash/${moduleSlug}/${item.id}`);
    };

    const statCards = [
        {
            title: 'Total Deleted',
            value: counts.total,
            icon: Archive,
            description: 'All deleted records',
            color: 'bg-orange-100 text-orange-600 dark:bg-orange-950/50 dark:text-orange-400',
        },
        {
            title: 'Master Sheets',
            value: counts.master_sheets,
            icon: FileSpreadsheet,
            description: 'Deleted master records',
            color: 'bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400',
        },
        {
            title: 'Registration & Payment',
            value: counts.registrations,
            icon: CreditCard,
            description: 'Deleted payment records',
            color: 'bg-violet-100 text-violet-600 dark:bg-violet-950/50 dark:text-violet-400',
        },
        {
            title: 'Access Info',
            value: counts.access_infos,
            icon: KeyRound,
            description: 'Deleted access records',
            color: 'bg-amber-100 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400',
        },
    ];

    const inputClass =
        'w-full rounded-xl border border-orange-100 bg-white px-4 py-2.5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200';

    return (
        <>
            <Head title="Trash" />

            <div className="min-h-screen space-y-6 bg-gray-50/70 p-4 md:p-6 dark:bg-gray-950">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-orange-600">
                            <Archive size={16} />
                            Record Management
                        </div>

                        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                            <Trash2 className="size-6 text-orange-600" />
                            Trash
                        </h1>

                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Manage deleted records. Restore or permanently delete them.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 self-start rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-700 dark:border-amber-900/40 dark:bg-amber-950/30 dark:text-amber-400">
                        <AlertTriangle size={17} />
                        Permanent deletion cannot be undone
                    </div>
                </div>

                {/* Statistics */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <div
                                key={card.title}
                                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
                            >
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                        {card.title}
                                    </p>

                                    <div className={`rounded-xl p-3 ${card.color}`}>
                                        <Icon size={21} />
                                    </div>
                                </div>

                                <h2 className="mt-4 text-3xl font-bold tabular-nums text-gray-900 dark:text-white">
                                    {card.value.toLocaleString()}
                                </h2>

                                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                    {card.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Warning */}
                <div className="flex items-start gap-3 rounded-2xl border border-orange-200 bg-orange-50/70 p-4 dark:border-orange-900/40 dark:bg-orange-950/20">
                    <div className="rounded-lg bg-orange-100 p-2 text-orange-600 dark:bg-orange-950/50 dark:text-orange-400">
                        <ShieldAlert size={20} />
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-orange-800 dark:text-orange-300">
                            Important Notice
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-orange-700 dark:text-orange-400">
                            Restoring a record will return it to its original module.
                            Permanently deleting a record cannot be reversed.
                        </p>
                    </div>
                </div>

                {/* Search and Filter */}
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4 dark:border-gray-800">
                        <div className="rounded-lg bg-orange-100 p-2 text-orange-600 dark:bg-orange-950/50 dark:text-orange-400">
                            <Search size={18} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-gray-900 dark:text-white">
                                Search & Filter
                            </h2>
                            <p className="text-xs text-gray-500">
                                Find deleted records quickly.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSearch} className="space-y-4 p-5">
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Search Records
                                </label>

                                <div className="relative">
                                    <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={17} />

                                    <input
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Search ID, name or brand..."
                                        className={`${inputClass} pl-10`}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Select Module
                                </label>

                                <select
                                    value={module}
                                    onChange={(e) => setModule(e.target.value)}
                                    className={inputClass}
                                >
                                    <option value="">All Modules</option>
                                    {moduleOptions.map((item) => (
                                        <option key={item} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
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

                {/* Trash Table */}
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <div className="flex flex-col justify-between gap-2 border-b border-gray-100 px-5 py-4 sm:flex-row sm:items-center dark:border-gray-800">
                        <div>
                            <h2 className="font-semibold text-gray-900 dark:text-white">
                                Deleted Records
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                {items.length} records found
                            </p>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Archive size={15} className="text-orange-500" />
                            Recycle Bin
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-orange-50/70 text-xs uppercase tracking-wider text-gray-600 dark:bg-gray-800/70 dark:text-gray-400">
                                <tr>
                                    <th className="px-5 py-4 font-semibold">Module</th>
                                    <th className="px-5 py-4 font-semibold">Record</th>
                                    <th className="px-5 py-4 font-semibold">Identifier</th>
                                    <th className="px-5 py-4 font-semibold">Deleted At</th>
                                    <th className="px-5 py-4 text-right font-semibold">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                {items.length > 0 ? (
                                    items.map((item) => (
                                        <tr
                                            key={`${item.module}-${item.id}`}
                                            className="transition hover:bg-orange-50/40 dark:hover:bg-gray-800/40"
                                        >
                                            <td className="whitespace-nowrap px-5 py-4">
                                                <span className="inline-flex rounded-lg bg-orange-100 px-2.5 py-1.5 text-xs font-semibold text-orange-700 dark:bg-orange-950/50 dark:text-orange-400">
                                                    {item.module}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="font-semibold text-gray-800 dark:text-gray-200">
                                                    {item.title}
                                                </div>
                                            </td>

                                            <td className="px-5 py-4 text-gray-500 dark:text-gray-400">
                                                {item.identifier}
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4">
                                                <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                                                    <Clock3 size={14} className="text-orange-500" />
                                                    {item.deleted_at}
                                                </div>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex flex-wrap justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleRestore(item)}
                                                        title="Restore record"
                                                        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-900/40 dark:bg-emerald-950/30 dark:text-emerald-400 dark:hover:bg-emerald-950/60"
                                                    >
                                                        <RotateCcw size={15} />
                                                        Restore
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => handlePermanentDelete(item)}
                                                        title="Permanently delete record"
                                                        className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-400 dark:hover:bg-red-950/60"
                                                    >
                                                        <Trash2 size={15} />
                                                        Delete Forever
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-5 py-16 text-center">
                                            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-orange-500 dark:bg-orange-950/30">
                                                <Archive size={30} />
                                            </div>

                                            <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                                                Trash is empty
                                            </h3>

                                            <p className="mt-1 text-sm text-gray-500">
                                                Deleted records will appear here.
                                            </p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}
