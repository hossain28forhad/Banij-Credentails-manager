import { Head, Link, router } from '@inertiajs/react';
import {
    Search,
    Eye,
    Pencil,
    Trash2,
    Plus,
    Globe,
    Building2,
    Fingerprint,
    RotateCcw,
} from 'lucide-react';
import { useState } from 'react';

interface MasterSheet {
    df_id: string;
    brand_name: string;
    website_link: string | null;
}

interface AccessInfo {
    id: number;
    master_sheet: MasterSheet;
}

interface Props {
    accessInfos: {
        data: AccessInfo[];
        links: { url: string | null; label: string; active: boolean }[];
    };
    filters: {
        search: string | null;
    };
    canManage: boolean;
}

export default function Index({ accessInfos, filters, canManage }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

        router.get(
            '/access-info',
            { search },
            { preserveState: true, replace: true }
        );
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this Access Info?')) {
            router.delete(`/access-info/${id}`);
        }
    };

    return (
        <>
            <Head title="Access Info" />

            <div className="flex flex-1 flex-col gap-6 p-4">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-orange-600">
                            <Fingerprint className="h-4 w-4" />
                            Website Management
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight">
                            Access Info
                        </h1>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage website access information.
                        </p>
                    </div>

                    {canManage && (
                        <Link
                            href="/access-info/create"
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700"
                        >
                            <Plus className="h-4 w-4" />
                            Add Access Info
                        </Link>
                    )}
                </div>

                {/* Search */}
                <div className="rounded-xl border border-sidebar-border/70 bg-card p-4 shadow-sm">
                    <form
                        onSubmit={handleSearch}
                        className="flex flex-col gap-3 sm:flex-row"
                    >
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search DF ID, Brand Name or Website URL..."
                                className="h-10 w-full rounded-lg border border-input bg-background pl-10 pr-4 text-sm outline-none transition-colors focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                            />
                        </div>

                        <div className="flex gap-2">
                            <button
                                type="submit"
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
                            >
                                <Search className="h-4 w-4" />
                                Search
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setSearch('');
                                    router.get('/access-info', {}, {
                                        preserveState: true,
                                        replace: true,
                                    });
                                }}
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
                            >
                                <RotateCcw className="h-4 w-4" />
                                Reset
                            </button>
                        </div>
                    </form>
                </div>

                {/* Table */}
                <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-card shadow-sm">
                    <div className="flex items-center justify-between border-b border-sidebar-border/70 px-5 py-4">
                        <div>
                            <h2 className="font-semibold">Access Information</h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Website access records and details.
                            </p>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400">
                            <Globe className="h-5 w-5" />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-orange-50/80 dark:bg-orange-950/30">
                                <tr>
                                    <th className="px-5 py-4 text-left font-semibold text-foreground">
                                        DF ID
                                    </th>
                                    <th className="px-5 py-4 text-left font-semibold text-foreground">
                                        Brand Name
                                    </th>
                                    <th className="px-5 py-4 text-left font-semibold text-foreground">
                                        Website URL
                                    </th>
                                    <th className="px-5 py-4 text-center font-semibold text-foreground">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-sidebar-border/70">
                                {accessInfos.data.length > 0 ? (
                                    accessInfos.data.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="transition-colors hover:bg-orange-50/40 dark:hover:bg-orange-950/10"
                                        >
                                            <td className="whitespace-nowrap px-5 py-4">
                                                <span className="inline-flex items-center gap-2 font-semibold text-orange-600">
                                                    <Fingerprint className="h-4 w-4" />
                                                    {item.master_sheet?.df_id}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-2 font-medium">
                                                    <Building2 className="h-4 w-4 shrink-0 text-muted-foreground" />
                                                    {item.master_sheet?.brand_name}
                                                </div>
                                            </td>

                                            <td className="max-w-xs px-5 py-4">
                                                {item.master_sheet?.website_link ? (
                                                    <a
                                                        href={item.master_sheet.website_link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-2 break-all text-orange-600 transition-colors hover:text-orange-700 hover:underline"
                                                    >
                                                        <Globe className="h-4 w-4 shrink-0" />
                                                        {item.master_sheet.website_link}
                                                    </a>
                                                ) : (
                                                    <span className="text-muted-foreground">
                                                        -
                                                    </span>
                                                )}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <Link
                                                        href={`/access-info/${item.id}`}
                                                        title="View"
                                                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-sidebar-border/70 text-muted-foreground transition-colors hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600 dark:hover:border-orange-800 dark:hover:bg-orange-950/40"
                                                    >
                                                        <Eye className="h-4 w-4" />
                                                    </Link>

                                                    {canManage && (
                                                        <>
                                                            <Link
                                                                href={`/access-info/${item.id}/edit`}
                                                                title="Edit"
                                                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-sidebar-border/70 text-muted-foreground transition-colors hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600 dark:hover:border-orange-800 dark:hover:bg-orange-950/40"
                                                            >
                                                                <Pencil className="h-4 w-4" />
                                                            </Link>

                                                            <button
                                                                type="button"
                                                                onClick={() => handleDelete(item.id)}
                                                                title="Delete"
                                                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-sidebar-border/70 text-muted-foreground transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:hover:border-red-900 dark:hover:bg-red-950/30"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-5 py-14 text-center"
                                        >
                                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400">
                                                <Globe className="h-6 w-6" />
                                            </div>

                                            <p className="mt-3 font-semibold">
                                                No Access Info found
                                            </p>

                                            <p className="mt-1 text-sm text-muted-foreground">
                                                No website access records are available.
                                            </p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {accessInfos.links.length > 0 && (
                        <div className="flex flex-wrap items-center justify-center gap-2 border-t border-sidebar-border/70 px-5 py-4">
                            {accessInfos.links.map((link, index) => (
                                <button
                                    key={index}
                                    disabled={!link.url}
                                    onClick={() => link.url && router.visit(link.url)}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`min-w-9 rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                                        link.active
                                            ? 'border-orange-600 bg-orange-600 text-white'
                                            : 'border-sidebar-border/70 bg-background hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600 dark:hover:border-orange-800 dark:hover:bg-orange-950/40'
                                    }`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
