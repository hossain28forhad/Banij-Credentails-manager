import { Head, Link } from '@inertiajs/react';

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

interface MasterSheetsProps {
    masterSheets: MasterSheet[];
    canManage: boolean;
}

export default function MasterSheets({
    masterSheets,
    canManage,
}: MasterSheetsProps) {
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

                    {canManage && (
                        <Link
                            href="/master-sheets/create"
                            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
                        >
                            + Create Master Sheet
                        </Link>
                    )}
                </div>

                {/* Master Sheet List */}
                <div className="overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">

                    <div className="flex items-center justify-between border-b p-5">
                        <h2 className="text-lg font-semibold">
                            Master Sheet Records
                        </h2>

                        <span className="rounded-full bg-muted px-3 py-1 text-sm">
                            {masterSheets.length} Records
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
                                {masterSheets.map((sheet) => (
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
                                                className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                    sheet.status === 'active'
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

                                {masterSheets.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-5 py-10 text-center text-muted-foreground">
                                            No Master Sheet records found.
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

MasterSheets.layout = {
    breadcrumbs: [
        {
            title: 'Master Sheet',
            href: '/master-sheets',
        },
    ],
};
