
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
            color: 'text-primary bg-primary/10',
        },
        {
            title: 'Master Sheets',
            value: counts.master_sheets,
            icon: FileSpreadsheet,
            color: 'text-blue-500 bg-blue-500/10',
        },
        {
            title: 'Registration & Payment',
            value: counts.registrations,
            icon: CreditCard,
            color: 'text-violet-500 bg-violet-500/10',
        },
        {
            title: 'Access Info',
            value: counts.access_infos,
            icon: KeyRound,
            color: 'text-amber-500 bg-amber-500/10',
        },
    ];

    return (
        <>
            <Head title="Trash" />

            <div className="space-y-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="flex items-center gap-2 text-2xl font-bold">
                            <Trash2 className="size-6 text-destructive" />
                            Trash
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage deleted records. Restore or permanently delete them.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-600">
                        <AlertTriangle className="size-4" />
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
                                className="rounded-xl border bg-card p-5 shadow-sm"
                            >
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-medium text-muted-foreground">
                                        {card.title}
                                    </p>
                                    <div className={`rounded-lg p-2.5 ${card.color}`}>
                                        <Icon className="size-5" />
                                    </div>
                                </div>

                                <h2 className="mt-4 text-3xl font-bold tabular-nums">
                                    {card.value.toLocaleString()}
                                </h2>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Deleted records
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Search and Filter */}
                <div className="rounded-xl border bg-card p-5 shadow-sm">
                    <form onSubmit={handleSearch} className="space-y-3">
                        <div className="grid gap-3 md:grid-cols-2">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                <input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search ID, name or brand..."
                                    className="w-full rounded-lg border bg-background py-2 pl-10 pr-4"
                                />
                            </div>

                            <select
                                value={module}
                                onChange={(e) => setModule(e.target.value)}
                                className="rounded-lg border bg-background px-3 py-2"
                            >
                                <option value="">All Modules</option>
                                {moduleOptions.map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex gap-2">
                            <button
                                type="submit"
                                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground"
                            >
                                <Search size={17} />
                                Search
                            </button>

                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm hover:bg-muted"
                            >
                                <RotateCcw size={16} />
                                Reset
                            </button>
                        </div>
                    </form>
                </div>

                {/* Trash Table */}
                <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                    <div className="border-b p-5">
                        <h3 className="font-semibold">Deleted Records</h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                            {items.length} records found
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-muted">
                                <tr>
                                    <th className="p-4 text-left">Module</th>
                                    <th className="p-4 text-left">Record</th>
                                    <th className="p-4 text-left">Identifier</th>
                                    <th className="p-4 text-left">Deleted At</th>
                                    <th className="p-4 text-right">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {items.length > 0 ? (
                                    items.map((item) => (
                                        <tr
                                            key={`${item.module}-${item.id}`}
                                            className="border-t transition-colors hover:bg-muted/30"
                                        >
                                            <td className="p-4">
                                                <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                                                    {item.module}
                                                </span>
                                            </td>

                                            <td className="p-4 font-medium">
                                                {item.title}
                                            </td>

                                            <td className="p-4 text-muted-foreground">
                                                {item.identifier}
                                            </td>

                                            <td className="p-4 whitespace-nowrap text-xs text-muted-foreground">
                                                {item.deleted_at}
                                            </td>

                                            <td className="p-4">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleRestore(item)}
                                                        title="Restore record"
                                                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 px-3 py-2 text-xs font-medium text-emerald-600 hover:bg-emerald-500/10"
                                                    >
                                                        <RotateCcw size={15} />
                                                        Restore
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => handlePermanentDelete(item)}
                                                        title="Permanently delete record"
                                                        className="inline-flex items-center gap-1.5 rounded-lg border border-destructive/30 px-3 py-2 text-xs font-medium text-destructive hover:bg-destructive/10"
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
                                        <td
                                            colSpan={5}
                                            className="p-12 text-center"
                                        >
                                            <Archive className="mx-auto mb-3 size-10 text-muted-foreground/50" />
                                            <p className="font-medium">
                                                Trash is empty
                                            </p>
                                            <p className="mt-1 text-xs text-muted-foreground">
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
