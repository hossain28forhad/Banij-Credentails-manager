import { Upload, FileSpreadsheet, FileText, Plus, Search, RotateCcw, Eye, Pencil, Trash2, Database, Building2 } from 'lucide-react';
import { Head, Link, router } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

interface MasterSheet {
    id: number;
    df_id: string;
    client_name: string;
    brand_name: string;
    website_link: string | null;
    client_email: string | null;
    client_phone: string | null;
    status: 'active' | 'inactive';
    created_at: string;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedMasterSheets {
    data: MasterSheet[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: PaginationLink[];
}

interface MasterSheetsProps {
    masterSheets: PaginatedMasterSheets;
    canManage: boolean;
    filters: {
        search?: string;
        status?: string;
        per_page?: string;
    };
}

const getExportUrl = (
    type: 'excel' | 'pdf',
    search?: string,
    status?: string,
) => {
    const params = new URLSearchParams();

    if (search) params.set('search', search);
    if (status) params.set('status', status);

    const query = params.toString();

    return `/master-sheets/export/${type}${query ? `?${query}` : ''}`;
};

export default function MasterSheets({
    masterSheets,
    canManage,
    filters,
}: MasterSheetsProps) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [status, setStatus] = useState(filters.status ?? '');
    const [perPage, setPerPage] = useState(filters.per_page ?? '10');

    const applyFilters = (e: FormEvent) => {
        e.preventDefault();

        router.get(
            '/master-sheets',
            {
                search,
                status,
                per_page: perPage,
            },
            {
                preserveState: true,
                replace: true,
            },
        );
    };

    const clearFilters = () => {
        setSearch('');
        setStatus('');
        setPerPage('10');

        router.get('/master-sheets', {}, {
            preserveState: true,
            replace: true,
        });
    };

    const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];

        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        router.post('/master-sheets/import', formData, {
            forceFormData: true,
            onSuccess: () => {
                event.target.value = '';
            },
        });
    };

    return (
        <>
            <Head title="Master Sheet" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4">

                {/* Header */}
                <div className="rounded-2xl bg-gradient-to-r from-orange-600 to-amber-500 p-6 text-white shadow-lg shadow-orange-200/50 dark:shadow-none">
                    <div className="flex flex-wrap items-center justify-between gap-5">
                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-white/20 p-3">
                                <Database className="h-8 w-8" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold">
                                    Master Sheet
                                </h1>
                                <p className="mt-1 text-sm text-orange-50">
                                    Manage and view all client and brand information.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {canManage && (
                                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/25">
                                    <Upload className="h-4 w-4" />
                                    Import Excel
                                    <input
                                        type="file"
                                        accept=".xlsx,.xls,.csv"
                                        className="hidden"
                                        onChange={handleImport}
                                    />
                                </label>
                            )}

                            <a
                                href={getExportUrl('excel', search, status)}
                                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-green-700 transition hover:bg-green-50"
                            >
                                <FileSpreadsheet className="h-4 w-4" />
                                Excel
                            </a>

                            <a
                                href={getExportUrl('pdf', search, status)}
                                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                            >
                                <FileText className="h-4 w-4" />
                                PDF
                            </a>

                            {canManage && (
                                <Link
                                    href="/master-sheets/create"
                                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                                >
                                    <Plus className="h-4 w-4" />
                                    Create New
                                </Link>
                            )}
                        </div>
                    </div>
                </div>

                {/* Summary */}
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-orange-100 bg-white p-5 shadow-sm dark:border-orange-900/40 dark:bg-card">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Total Records
                                </p>
                                <h2 className="mt-2 text-3xl font-bold">
                                    {masterSheets.total}
                                </h2>
                            </div>
                            <div className="rounded-xl bg-orange-100 p-3 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
                                <Database className="h-6 w-6" />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-orange-100 bg-white p-5 shadow-sm dark:border-orange-900/40 dark:bg-card">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Current Page
                                </p>
                                <h2 className="mt-2 text-3xl font-bold">
                                    {masterSheets.current_page}
                                    <span className="ml-2 text-base font-medium text-muted-foreground">
                                        / {masterSheets.last_page}
                                    </span>
                                </h2>
                            </div>
                            <div className="rounded-xl bg-orange-100 p-3 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
                                <Building2 className="h-6 w-6" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Search and Filter */}
                <div className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm dark:border-orange-900/40 dark:bg-card">
                    <div className="flex items-center gap-3 border-b border-orange-100 bg-orange-50/70 px-6 py-4 dark:border-orange-900/40 dark:bg-orange-950/20">
                        <div className="rounded-lg bg-orange-100 p-2 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
                            <Search className="h-5 w-5" />
                        </div>
                        <div>
                            <h2 className="font-semibold">Search & Filter</h2>
                            <p className="text-xs text-muted-foreground">
                                Find client records using search and status.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={applyFilters} className="grid gap-4 p-6 md:grid-cols-4">
                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-medium">
                                Search Records
                            </label>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="DF ID, client, brand, email, phone..."
                                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Account Status
                            </label>
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                            >
                                <option value="">All Status</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Records Per Page
                            </label>
                            <select
                                value={perPage}
                                onChange={(e) => setPerPage(e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                            >
                                <option value="10">10</option>
                                <option value="25">25</option>
                                <option value="50">50</option>
                                <option value="100">100</option>
                            </select>
                        </div>

                        <div className="flex flex-wrap gap-2 md:col-span-4">
                            <button
                                type="submit"
                                className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
                            >
                                <Search className="h-4 w-4" />
                                Search & Filter
                            </button>

                            <button
                                type="button"
                                onClick={clearFilters}
                                className="inline-flex items-center gap-2 rounded-lg border border-orange-200 px-5 py-2.5 text-sm font-medium transition hover:bg-orange-50 dark:border-orange-900/50 dark:hover:bg-orange-950/30"
                            >
                                <RotateCcw className="h-4 w-4" />
                                Clear Filters
                            </button>
                        </div>
                    </form>
                </div>

                {/* Master Sheet List */}
                <div className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm dark:border-orange-900/40 dark:bg-card">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-orange-100 px-6 py-5 dark:border-orange-900/40">
                        <div>
                            <h2 className="text-lg font-bold">
                                Master Sheet Records
                            </h2>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Client and brand directory.
                            </p>
                        </div>

                        <span className="rounded-full bg-orange-100 px-4 py-1.5 text-sm font-semibold text-orange-700 dark:bg-orange-950 dark:text-orange-400">
                            {masterSheets.total} Records
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-orange-50/70 text-slate-600 dark:bg-orange-950/20 dark:text-slate-300">
                                <tr>
                                    <th className="px-6 py-4 font-semibold">DF ID</th>
                                    <th className="px-6 py-4 font-semibold">Client Name</th>
                                    <th className="px-6 py-4 font-semibold">Brand Name</th>
                                    <th className="px-6 py-4 font-semibold">Status</th>
                                    <th className="px-6 py-4 text-right font-semibold">Action</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-border">
                                {masterSheets.data.map((sheet) => (
                                    <tr
                                        key={sheet.id}
                                        className="transition hover:bg-orange-50/40 dark:hover:bg-orange-950/10"
                                    >
                                        <td className="px-6 py-4">
                                            <span className="rounded-md bg-orange-50 px-2.5 py-1 font-semibold text-orange-700 dark:bg-orange-950 dark:text-orange-400">
                                                {sheet.df_id}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4 font-medium">
                                            {sheet.client_name}
                                        </td>

                                        <td className="px-6 py-4 font-semibold">
                                            {sheet.brand_name}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span
                                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                                                    sheet.status === 'active'
                                                        ? 'bg-green-500/10 text-green-600'
                                                        : 'bg-red-500/10 text-red-500'
                                                }`}
                                            >
                                                <span className={`h-1.5 w-1.5 rounded-full ${
                                                    sheet.status === 'active'
                                                        ? 'bg-green-500'
                                                        : 'bg-red-500'
                                                }`} />
                                                {sheet.status === 'active' ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Link
                                                    href={`/master-sheets/${sheet.id}`}
                                                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700 dark:hover:bg-orange-950/30"
                                                >
                                                    <Eye className="h-3.5 w-3.5" />
                                                    View
                                                </Link>

                                                {canManage && (
                                                    <>
                                                        <Link
                                                            href={`/master-sheets/${sheet.id}/edit`}
                                                            className="inline-flex items-center gap-1.5 rounded-lg border border-orange-200 px-3 py-2 text-xs font-semibold text-orange-700 transition hover:bg-orange-50 dark:border-orange-900/50 dark:text-orange-400 dark:hover:bg-orange-950/30"
                                                        >
                                                            <Pencil className="h-3.5 w-3.5" />
                                                            Edit
                                                        </Link>

                                                        <Link
                                                            href={`/master-sheets/${sheet.id}`}
                                                            method="delete"
                                                            as="button"
                                                            onBefore={() =>
                                                                confirm(`Are you sure you want to delete ${sheet.brand_name}?`)
                                                            }
                                                            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-900/50 dark:hover:bg-red-950/30"
                                                        >
                                                            <Trash2 className="h-3.5 w-3.5" />
                                                            Delete
                                                        </Link>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {masterSheets.data.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-16 text-center">
                                            <Database className="mx-auto mb-3 h-10 w-10 text-orange-300" />
                                            <p className="font-semibold">No Master Sheet records found</p>
                                            <p className="mt-1 text-sm text-muted-foreground">
                                                Try changing your search or filter.
                                            </p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-orange-100 px-6 py-5 dark:border-orange-900/40">
                        <p className="text-sm text-muted-foreground">
                            Showing <span className="font-semibold text-foreground">{masterSheets.from ?? 0}</span> to{' '}
                            <span className="font-semibold text-foreground">{masterSheets.to ?? 0}</span> of{' '}
                            <span className="font-semibold text-foreground">{masterSheets.total}</span> records
                        </p>

                        <div className="flex flex-wrap items-center gap-1">
                            {masterSheets.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url ?? '#'}
                                    preserveState
                                    preserveScroll
                                    className={`rounded-lg border px-3 py-2 text-sm transition ${
                                        link.active
                                            ? 'border-orange-600 bg-orange-600 text-white'
                                            : link.url
                                                ? 'hover:border-orange-300 hover:bg-orange-50 dark:hover:bg-orange-950/30'
                                                : 'cursor-not-allowed opacity-40'
                                    }`}
                                    onClick={(e) => {
                                        if (!link.url) {
                                            e.preventDefault();
                                        }
                                    }}
                                >
                                    <span dangerouslySetInnerHTML={{ __html: link.label }} />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

MasterSheets.layout = {
    breadcrumbs: [
        {
            title: 'Master Sheet',
            href: '/master-sheets',
        },
    ],
};
