import { Upload } from 'lucide-react';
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

// Utility function to generate export URLs with optional query parameters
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

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">

                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Master Sheet
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage and view all client and brand information.
                        </p>

                    </div>

                    <div className="flex gap-2">
                        {canManage && (
                            <label className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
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
                            className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
                        >
                            Export Excel
                        </a>

                        <a
                            href={getExportUrl('pdf', search, status)}
                            className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                        >
                            Export PDF
                        </a>
                    </div>

                    {canManage && (
                        <Link
                            href="/master-sheets/create"
                            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
                        >
                            + Create Master Sheet
                        </Link>
                    )}
                </div>

                {/* Search and Filter */}
                <div className="rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border">
                    <form onSubmit={applyFilters} className="grid gap-4 md:grid-cols-4">

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-medium">
                                Search
                            </label>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search DF ID, client, brand, email, phone..."
                                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Status
                            </label>
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm"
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
                                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm"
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
                                className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
                            >
                                Search & Filter
                            </button>

                            <button
                                type="button"
                                onClick={clearFilters}
                                className="rounded-lg border px-5 py-2.5 text-sm font-medium hover:bg-muted"
                            >
                                Clear Filters
                            </button>
                        </div>
                    </form>
                </div>

                {/* Master Sheet List */}
                <div className="overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">

                    <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
                        <h2 className="text-lg font-semibold">
                            Master Sheet Records
                        </h2>

                        <span className="rounded-full bg-muted px-3 py-1 text-sm">
                            {masterSheets.total} Records
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted/50">
                                <tr>
                                    <th className="px-5 py-3 font-medium">DF ID</th>
                                    <th className="px-5 py-3 font-medium">Client Name</th>
                                    <th className="px-5 py-3 font-medium">Brand Name</th>
                                    <th className="px-5 py-3 font-medium">Status</th>
                                    <th className="px-5 py-3 text-right font-medium">Action</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-border">
                                {masterSheets.data.map((sheet) => (
                                    <tr key={sheet.id} className="hover:bg-muted/30">
                                        <td className="px-5 py-4 font-medium">
                                            {sheet.df_id}
                                        </td>

                                        <td className="px-5 py-4">
                                            {sheet.client_name}
                                        </td>

                                        <td className="px-5 py-4">
                                            {sheet.brand_name}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-medium ${sheet.status === 'active'
                                                    ? 'bg-green-500/10 text-green-600'
                                                    : 'bg-red-500/10 text-red-500'
                                                    }`}
                                            >
                                                {sheet.status === 'active' ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Link
                                                    href={`/master-sheets/${sheet.id}`}
                                                    className="rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-muted"
                                                >
                                                    View
                                                </Link>

                                                {canManage && (
                                                    <>
                                                        <Link
                                                            href={`/master-sheets/${sheet.id}/edit`}
                                                            className="rounded-lg border border-primary/30 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/10"
                                                        >
                                                            Edit
                                                        </Link>

                                                        <Link
                                                            href={`/master-sheets/${sheet.id}`}
                                                            method="delete"
                                                            as="button"
                                                            onBefore={() =>
                                                                confirm(`Are you sure you want to delete ${sheet.brand_name}?`)
                                                            }
                                                            className="rounded-lg border border-red-500/30 px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-500/10"
                                                        >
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
                                        <td colSpan={5} className="px-5 py-10 text-center text-muted-foreground">
                                            No Master Sheet records found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t p-5">
                        <p className="text-sm text-muted-foreground">
                            Showing {masterSheets.from ?? 0} to {masterSheets.to ?? 0} of {masterSheets.total} records
                        </p>

                        <div className="flex flex-wrap items-center gap-1">
                            {masterSheets.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url ?? '#'}
                                    preserveState
                                    preserveScroll
                                    className={`rounded-lg border px-3 py-2 text-sm ${link.active
                                        ? 'border-primary bg-primary text-primary-foreground'
                                        : link.url
                                            ? 'hover:bg-muted'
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
