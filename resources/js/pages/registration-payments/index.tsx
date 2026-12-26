
import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    Search,
    Plus,
    Eye,
    Pencil,
    Trash2,
    Upload,
    Download,
    FileSpreadsheet,
    Users,
    CalendarDays,
    Building2,
    RotateCcw,
} from 'lucide-react';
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

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3">
                        <div className="rounded-xl bg-orange-100 p-3 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
                            <FileSpreadsheet className="size-6" />
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                                Registration & Payment
                            </h1>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Manage client registration and payment records.
                            </p>
                        </div>
                    </div>

                    {canManage && (
                        <div className="flex flex-wrap items-center gap-2">
                            <a
                                href="/registration-payments/export-excel"
                                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-orange-300 hover:bg-orange-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-orange-950/30"
                            >
                                <Download className="size-4 text-orange-600" />
                                Export Excel
                            </a>

                            <Link
                                href="/registration-payments/create"
                                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-200 transition hover:from-orange-600 hover:to-amber-600 dark:shadow-none"
                            >
                                <Plus className="size-4" />
                                Create Registration
                            </Link>
                        </div>
                    )}
                </div>

                {/* Summary */}
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="rounded-xl bg-orange-100 p-3 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
                            <Users className="size-5" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Total Records
                            </p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                {registrationPayments.total}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="rounded-xl bg-amber-100 p-3 text-amber-600 dark:bg-amber-950 dark:text-amber-400">
                            <CalendarDays className="size-5" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Current Page
                            </p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                {registrationPayments.current_page}
                                <span className="ml-1 text-sm font-medium text-gray-400">
                                    / {registrationPayments.last_page}
                                </span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Import */}
                {canManage && (
                    <form
                        onSubmit={handleImport}
                        className="overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"
                    >
                        <div className="flex items-center gap-3 border-b border-orange-100 bg-orange-50/70 px-5 py-4 dark:border-gray-800 dark:bg-orange-950/20">
                            <div className="rounded-lg bg-white p-2 text-orange-600 shadow-sm dark:bg-gray-800">
                                <Upload className="size-5" />
                            </div>
                            <div>
                                <h2 className="font-semibold text-gray-900 dark:text-white">
                                    Import Registration Records
                                </h2>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    Upload an Excel or CSV file.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-end">
                            <div className="flex-1">
                                <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    Select Excel File
                                </label>
                                <input
                                    type="file"
                                    accept=".xlsx,.xls,.csv"
                                    onChange={(e) =>
                                        setData('file', e.target.files?.[0] ?? null)
                                    }
                                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 file:mr-4 file:rounded-lg file:border-0 file:bg-orange-50 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-orange-600 hover:file:bg-orange-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:file:bg-orange-950 dark:file:text-orange-400"
                                />
                                {errors.file && (
                                    <p className="mt-1.5 text-xs font-medium text-red-500">
                                        {errors.file}
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={!data.file || processing}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-3 text-sm font-semibold text-white transition hover:from-orange-600 hover:to-amber-600 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Upload className="size-4" />
                                {processing ? 'Importing...' : 'Import Excel'}
                            </button>
                        </div>
                    </form>
                )}

                {/* Search */}
                <form
                    onSubmit={handleSearch}
                    className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center dark:border-gray-800 dark:bg-gray-900"
                >
                    <div className="relative w-full flex-1">
                        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search Client ID, Name, Brand or Month..."
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pr-4 pl-10 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:focus:ring-orange-950"
                        />
                    </div>

                    <div className="flex gap-2">
                        <button
                            type="submit"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                        >
                            <Search className="size-4" />
                            Search
                        </button>

                        {search && (
                            <Link
                                href="/registration-payments"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                            >
                                <RotateCcw className="size-4" />
                                Clear
                            </Link>
                        )}
                    </div>
                </form>

                {/* Table */}
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-gray-800">
                        <div>
                            <h2 className="font-semibold text-gray-900 dark:text-white">
                                Registration Records
                            </h2>
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                View and manage client registrations.
                            </p>
                        </div>
                        <Building2 className="size-5 text-orange-500" />
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-orange-50/70 dark:bg-orange-950/20">
                                <tr>
                                    <th className="px-5 py-4 text-left font-semibold text-gray-700 dark:text-gray-300">
                                        Client ID
                                    </th>
                                    <th className="px-5 py-4 text-left font-semibold text-gray-700 dark:text-gray-300">
                                        Client Name
                                    </th>
                                    <th className="px-5 py-4 text-left font-semibold text-gray-700 dark:text-gray-300">
                                        Month
                                    </th>
                                    <th className="px-5 py-4 text-left font-semibold text-gray-700 dark:text-gray-300">
                                        Joining Date
                                    </th>
                                    <th className="px-5 py-4 text-left font-semibold text-gray-700 dark:text-gray-300">
                                        Brand Name
                                    </th>
                                    <th className="px-5 py-4 text-right font-semibold text-gray-700 dark:text-gray-300">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                {registrationPayments.data.length > 0 ? (
                                    registrationPayments.data.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="transition hover:bg-orange-50/40 dark:hover:bg-orange-950/10"
                                        >
                                            <td className="px-5 py-4 font-semibold text-orange-600 dark:text-orange-400">
                                                {item.client_id}
                                            </td>
                                            <td className="px-5 py-4 font-medium text-gray-800 dark:text-gray-200">
                                                {item.client_name}
                                            </td>
                                            <td className="px-5 py-4 text-gray-600 dark:text-gray-400">
                                                {item.month}
                                            </td>
                                            <td className="px-5 py-4 text-gray-600 dark:text-gray-400">
                                                {item.joining_date}
                                            </td>
                                            <td className="px-5 py-4 text-gray-800 dark:text-gray-200">
                                                {item.brand_name}
                                            </td>
                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-1">
                                                    <Link
                                                        href={`/registration-payments/${item.id}`}
                                                        className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50 dark:hover:bg-blue-950/30"
                                                        title="View"
                                                    >
                                                        <Eye className="size-4" />
                                                    </Link>

                                                    {canManage && (
                                                        <>
                                                            <Link
                                                                href={`/registration-payments/${item.id}/edit`}
                                                                className="rounded-lg p-2 text-orange-600 transition hover:bg-orange-50 dark:hover:bg-orange-950/30"
                                                                title="Edit"
                                                            >
                                                                <Pencil className="size-4" />
                                                            </Link>

                                                            <button
                                                                type="button"
                                                                onClick={() => handleDelete(item.id)}
                                                                className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 dark:hover:bg-red-950/30"
                                                                title="Delete"
                                                            >
                                                                <Trash2 className="size-4" />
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
                                            colSpan={6}
                                            className="px-5 py-14 text-center"
                                        >
                                            <div className="mx-auto flex max-w-xs flex-col items-center">
                                                <div className="mb-3 rounded-2xl bg-orange-50 p-4 text-orange-400 dark:bg-orange-950/30">
                                                    <FileSpreadsheet className="size-8" />
                                                </div>
                                                <p className="font-semibold text-gray-700 dark:text-gray-300">
                                                    No registration records found.
                                                </p>
                                                <p className="mt-1 text-xs text-gray-400">
                                                    Try changing your search.
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pagination */}
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Total Records:{' '}
                        <span className="font-bold text-gray-900 dark:text-white">
                            {registrationPayments.total}
                        </span>
                    </p>

                    <div className="flex flex-wrap gap-1">
                        {registrationPayments.links.map((link, index) => (
                            <button
                                key={index}
                                type="button"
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
                                className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
                                    link.active
                                        ? 'border-orange-500 bg-orange-500 text-white'
                                        : 'border-gray-200 bg-white text-gray-600 hover:bg-orange-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800'
                                } disabled:cursor-not-allowed disabled:opacity-40`}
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
