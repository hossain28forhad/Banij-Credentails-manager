import { Head, Link, router, useForm } from '@inertiajs/react';
import { Search, Plus, Eye, Pencil, Trash2, Upload, Download } from 'lucide-react';
import { useState, type FormEvent } from 'react';

interface RegistrationPayment {
    id: number;
    client_id: string;
    client_name: string;
    month: string;
    joining_date: string;
    brand_name: string;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedRegistrationPayments {
    data: RegistrationPayment[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    total: number;
}

interface Props {
    registrationPayments: PaginatedRegistrationPayments;
    canManage: boolean;
    filters: {
        search?: string;
    };
}

export default function RegistrationPaymentsIndex({
    registrationPayments,
    canManage,
    filters,
}: Props) {
    const [search, setSearch] = useState(filters.search ?? '');

    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
    } = useForm<{ file: File | null }>({
        file: null,
    });

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();

        router.get(
            '/registration-payments',
            { search },
            { preserveState: true, replace: true },
        );
    };

    const handleImport = (e: FormEvent) => {
        e.preventDefault();

        post('/registration-payments/import-excel', {
            forceFormData: true,
            onSuccess: () => reset(),
        });
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this record?')) {
            router.delete(`/registration-payments/${id}`);
        }
    };

    return (
        <>
            <Head title="Registration & Payment" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-semibold">
                            Registration & Payment
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Manage client registration and payment records.
                        </p>
                    </div>

                    {canManage && (
                        <div className="flex flex-wrap items-center gap-2">
                            <a
                                href="/registration-payments/export-excel"
                                className="inline-flex items-center gap-2 rounded-lg border border-input px-4 py-2 text-sm font-medium hover:bg-muted"
                            >
                                <Download className="h-4 w-4" />
                                Export Excel
                            </a>

                            <Link
                                href="/registration-payments/create"
                                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                            >
                                <Plus className="h-4 w-4" />
                                Create Registration
                            </Link>
                        </div>
                    )}
                </div>

                {canManage && (
                    <form
                        onSubmit={handleImport}
                        className="flex flex-col gap-3 rounded-xl border border-sidebar-border/70 p-4 sm:flex-row sm:items-end"
                    >
                        <div className="flex-1">
                            <label className="mb-2 block text-sm font-medium">
                                Import Excel File
                            </label>
                            <input
                                type="file"
                                accept=".xlsx,.xls,.csv"
                                onChange={(e) =>
                                    setData('file', e.target.files?.[0] ?? null)
                                }
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.file && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.file}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={!data.file || processing}
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
                        >
                            <Upload className="h-4 w-4" />
                            {processing ? 'Importing...' : 'Import Excel'}
                        </button>
                    </form>
                )}

                <form onSubmit={handleSearch} className="flex gap-2">
                    <div className="relative w-full max-w-md">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search Client ID, Name, Brand or Month..."
                            className="w-full rounded-lg border border-input bg-background py-2 pl-9 pr-3 text-sm"
                        />
                    </div>

                    <button
                        type="submit"
                        className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                    >
                        Search
                    </button>

                    {search && (
                        <Link
                            href="/registration-payments"
                            className="rounded-lg border border-input px-4 py-2 text-sm hover:bg-muted"
                        >
                            Clear
                        </Link>
                    )}
                </form>

                <div className="overflow-hidden rounded-xl border border-sidebar-border/70">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50">
                            <tr>
                                <th className="px-4 py-3 text-left font-medium">Client ID</th>
                                <th className="px-4 py-3 text-left font-medium">Client Name</th>
                                <th className="px-4 py-3 text-left font-medium">Month</th>
                                <th className="px-4 py-3 text-left font-medium">Joining Date</th>
                                <th className="px-4 py-3 text-left font-medium">Brand Name</th>
                                <th className="px-4 py-3 text-right font-medium">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-sidebar-border/70">
                            {registrationPayments.data.length > 0 ? (
                                registrationPayments.data.map((item) => (
                                    <tr key={item.id} className="hover:bg-muted/30">
                                        <td className="px-4 py-3">{item.client_id}</td>
                                        <td className="px-4 py-3">{item.client_name}</td>
                                        <td className="px-4 py-3">{item.month}</td>
                                        <td className="px-4 py-3">{item.joining_date}</td>
                                        <td className="px-4 py-3">{item.brand_name}</td>
                                        <td className="px-4 py-3">
                                            <div className="flex justify-end gap-2">
                                                <Link
                                                    href={`/registration-payments/${item.id}`}
                                                    className="rounded-md p-2 text-blue-600 hover:bg-muted"
                                                    title="View"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Link>

                                                {canManage && (
                                                    <>
                                                        <Link
                                                            href={`/registration-payments/${item.id}/edit`}
                                                            className="rounded-md p-2 text-green-600 hover:bg-muted"
                                                            title="Edit"
                                                        >
                                                            <Pencil className="h-4 w-4" />
                                                        </Link>

                                                        <button
                                                            onClick={() => handleDelete(item.id)}
                                                            className="rounded-md p-2 text-red-600 hover:bg-muted"
                                                            title="Delete"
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
                                    <td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">
                                        No registration records found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <p className="text-sm text-muted-foreground">
                        Total Records: {registrationPayments.total}
                    </p>

                    <div className="flex flex-wrap gap-1">
                        {registrationPayments.links.map((link, index) => (
                            <button
                                key={index}
                                disabled={!link.url}
                                onClick={() => {
                                    if (link.url) {
                                        router.visit(link.url, {
                                            preserveState: true,
                                        });
                                    }
                                }}
                                dangerouslySetInnerHTML={{
                                    __html: link.label,
                                }}
                                className={`rounded-md border px-3 py-1.5 text-sm ${link.active
                                        ? 'border-primary bg-primary text-primary-foreground'
                                        : 'border-input hover:bg-muted'
                                    } disabled:opacity-40`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

RegistrationPaymentsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Registration & Payment',
            href: '/registration-payments',
        },
    ],
};
