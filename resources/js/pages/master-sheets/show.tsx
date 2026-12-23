import { Head, Link } from '@inertiajs/react';
import { Download } from 'lucide-react';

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
        { label: 'DF ID', value: masterSheet.df_id },
        { label: 'Client Name', value: masterSheet.client_name },
        { label: 'Brand Name', value: masterSheet.brand_name },
        { label: 'Website Link', value: masterSheet.website_link },
        { label: 'Client Email', value: masterSheet.client_email },
        { label: 'Client Phone', value: masterSheet.client_phone },
    ];

    return (
        <>
            <Head title={`Master Sheet - ${masterSheet.brand_name}`} />

            <div className="flex flex-1 flex-col gap-6 p-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Master Sheet Details
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            View complete client and brand information.
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <Link
                            href="/master-sheets"
                            className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
                        >
                            Back
                        </Link>

                        {canManage && (
                            <Link
                                href={`/master-sheets/${masterSheet.id}/edit`}
                                className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                            >
                                Edit
                            </Link>
                        )}
                    </div>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6">

                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b pb-5">

                        <div>
                            <h2 className="text-lg font-semibold">
                                {masterSheet.brand_name}
                            </h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                DF ID: {masterSheet.df_id}
                            </p>
                        </div>

                        <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${masterSheet.status === 'active'
                                    ? 'bg-green-500/10 text-green-600'
                                    : 'bg-red-500/10 text-red-500'
                                }`}
                        >
                            {masterSheet.status === 'active' ? 'Active' : 'Inactive'}
                        </span>
                        <div className="flex items-center justify-start gap-2">
                            {/* Existing Active Status */}

                            <a
                                href={`/master-sheets/${masterSheet.id}/download`}
                                className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-blue-700"
                            >
                                <Download className="h-3.5 w-3.5" />
                                Download
                            </a>
                        </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                        {details.map((item) => (
                            <div key={item.label}>
                                <p className="mb-1 text-sm text-muted-foreground">
                                    {item.label}
                                </p>

                                {item.label === 'Website Link' && item.value ? (
                                    <a
                                        href={item.value}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="break-all text-sm font-medium text-primary hover:underline"
                                    >
                                        {item.value}
                                    </a>
                                ) : item.label === 'Client Email' && item.value ? (
                                    <a
                                        href={`mailto:${item.value}`}
                                        className="break-all text-sm font-medium text-primary hover:underline"
                                    >
                                        {item.value}
                                    </a>
                                ) : (
                                    <p className="break-words text-sm font-medium">
                                        {item.value || '—'}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 grid gap-4 border-t pt-5 text-xs text-muted-foreground sm:grid-cols-2">
                        <p>
                            Created: {new Date(masterSheet.created_at).toLocaleString()}
                        </p>
                        <p>
                            Last Updated: {new Date(masterSheet.updated_at).toLocaleString()}
                        </p>
                    </div>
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
