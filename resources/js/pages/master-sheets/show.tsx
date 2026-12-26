import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    Pencil,
    Download,
    Database,
    User,
    Building2,
    Globe,
    Mail,
    Phone,
    CalendarDays,
    Clock,
    ExternalLink,
    ShieldCheck,
} from 'lucide-react';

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
    updated_at: string;
}

interface ShowProps {
    masterSheet: MasterSheet;
    canManage: boolean;
}

export default function ShowMasterSheet({
    masterSheet,
    canManage,
}: ShowProps) {
    const details = [
        {
            label: 'DF ID',
            value: masterSheet.df_id,
            icon: Database,
        },
        {
            label: 'Client Name',
            value: masterSheet.client_name,
            icon: User,
        },
        {
            label: 'Brand Name',
            value: masterSheet.brand_name,
            icon: Building2,
        },
        {
            label: 'Website Link',
            value: masterSheet.website_link,
            icon: Globe,
        },
        {
            label: 'Client Email',
            value: masterSheet.client_email,
            icon: Mail,
        },
        {
            label: 'Client Phone',
            value: masterSheet.client_phone,
            icon: Phone,
        },
    ];

    return (
        <>
            <Head title={`Master Sheet - ${masterSheet.brand_name}`} />

            <div className="flex flex-1 flex-col gap-6 p-4">

                {/* Header */}
                <div className="rounded-2xl bg-gradient-to-r from-orange-600 to-amber-500 p-6 text-white shadow-lg shadow-orange-200/50 dark:shadow-none">
                    <div className="flex flex-wrap items-center justify-between gap-5">
                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-white/20 p-3">
                                <Database className="h-8 w-8" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold">
                                    Master Sheet Details
                                </h1>
                                <p className="mt-1 text-sm text-orange-50">
                                    Complete client and brand information.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <Link
                                href="/master-sheets"
                                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/25"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back
                            </Link>

                            {canManage && (
                                <Link
                                    href={`/master-sheets/${masterSheet.id}/edit`}
                                    className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-orange-700 transition hover:bg-orange-50"
                                >
                                    <Pencil className="h-4 w-4" />
                                    Edit Record
                                </Link>
                            )}
                        </div>
                    </div>
                </div>

                {/* Profile Card */}
                <div className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm dark:border-orange-900/40 dark:bg-card">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-orange-100 bg-orange-50/70 p-6 dark:border-orange-900/40 dark:bg-orange-950/20">
                        <div className="flex items-center gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-100 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
                                <Building2 className="h-7 w-7" />
                            </div>

                            <div>
                                <h2 className="text-xl font-bold">
                                    {masterSheet.brand_name}
                                </h2>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    DF ID: {masterSheet.df_id}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <span
                                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${
                                    masterSheet.status === 'active'
                                        ? 'bg-green-500/10 text-green-600'
                                        : 'bg-red-500/10 text-red-500'
                                }`}
                            >
                                <span
                                    className={`h-2 w-2 rounded-full ${
                                        masterSheet.status === 'active'
                                            ? 'bg-green-500'
                                            : 'bg-red-500'
                                    }`}
                                />
                                {masterSheet.status === 'active' ? 'Active' : 'Inactive'}
                            </span>

                            <a
                                href={`/master-sheets/${masterSheet.id}/download`}
                                className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
                            >
                                <Download className="h-4 w-4" />
                                Download
                            </a>
                        </div>
                    </div>

                    {/* Information */}
                    <div className="p-6">
                        <div className="mb-6">
                            <h3 className="text-base font-bold">
                                Client Information
                            </h3>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Registered client and brand details.
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {details.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.label}
                                        className="rounded-xl border border-orange-100 bg-orange-50/30 p-5 transition hover:border-orange-200 hover:bg-orange-50/70 dark:border-orange-900/30 dark:bg-orange-950/10 dark:hover:bg-orange-950/20"
                                    >
                                        <div className="mb-3 flex items-center gap-2">
                                            <div className="rounded-lg bg-orange-100 p-2 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
                                                <Icon className="h-4 w-4" />
                                            </div>
                                            <p className="text-xs font-semibold text-muted-foreground">
                                                {item.label}
                                            </p>
                                        </div>

                                        {item.label === 'Website Link' && item.value ? (
                                            <a
                                                href={item.value}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex max-w-full items-center gap-1 break-all text-sm font-semibold text-orange-600 hover:underline dark:text-orange-400"
                                            >
                                                {item.value}
                                                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                                            </a>
                                        ) : item.label === 'Client Email' && item.value ? (
                                            <a
                                                href={`mailto:${item.value}`}
                                                className="break-all text-sm font-semibold text-orange-600 hover:underline dark:text-orange-400"
                                            >
                                                {item.value}
                                            </a>
                                        ) : item.label === 'Client Phone' && item.value ? (
                                            <a
                                                href={`tel:${item.value}`}
                                                className="break-all text-sm font-semibold text-foreground hover:text-orange-600"
                                            >
                                                {item.value}
                                            </a>
                                        ) : (
                                            <p className="break-words text-sm font-semibold">
                                                {item.value || '—'}
                                            </p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Record Information */}
                    <div className="border-t border-orange-100 bg-orange-50/40 p-6 dark:border-orange-900/40 dark:bg-orange-950/10">
                        <h3 className="mb-4 text-sm font-bold">
                            Record Information
                        </h3>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-white p-2.5 text-orange-600 shadow-sm dark:bg-card dark:text-orange-400">
                                    <CalendarDays className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Created At
                                    </p>
                                    <p className="mt-1 text-sm font-semibold">
                                        {new Date(masterSheet.created_at).toLocaleString()}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="rounded-lg bg-white p-2.5 text-orange-600 shadow-sm dark:bg-card dark:text-orange-400">
                                    <Clock className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Last Updated
                                    </p>
                                    <p className="mt-1 text-sm font-semibold">
                                        {new Date(masterSheet.updated_at).toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-orange-500" />
                    Client information is managed securely.
                </div>
            </div>
        </>
    );
}

ShowMasterSheet.layout = {
    breadcrumbs: [
        { title: 'Master Sheet', href: '/master-sheets' },
        { title: 'Details', href: '#' },
    ],
};
