import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

interface MasterSheet {
    id: number;
    df_id: string;
    client_name: string;
    brand_name: string;
    website_link: string | null;
    client_email: string | null;
    client_phone: string | null;
    status: 'active' | 'inactive';
}

interface EditProps {
    masterSheet: MasterSheet;
}

export default function EditMasterSheet({ masterSheet }: EditProps) {
    const { data, setData, put, processing, errors } = useForm({
        df_id: masterSheet.df_id,
        client_name: masterSheet.client_name,
        brand_name: masterSheet.brand_name,
        website_link: masterSheet.website_link || '',
        client_email: masterSheet.client_email || '',
        client_phone: masterSheet.client_phone || '',
        status: masterSheet.status,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        put(`/master-sheets/${masterSheet.id}`);
    };

    return (
        <>
            <Head title={`Edit - ${masterSheet.brand_name}`} />

            <div className="flex flex-1 flex-col gap-6 p-4">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Edit Master Sheet
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Update client and brand information.
                    </p>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6">
                    <form onSubmit={submit} className="grid gap-5 md:grid-cols-2">

                        <div>
                            <label className="mb-2 block text-sm font-medium">DF ID *</label>
                            <input
                                value={data.df_id}
                                onChange={(e) => setData('df_id', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.df_id && <p className="mt-1 text-sm text-red-500">{errors.df_id}</p>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">Client Name *</label>
                            <input
                                value={data.client_name}
                                onChange={(e) => setData('client_name', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.client_name && <p className="mt-1 text-sm text-red-500">{errors.client_name}</p>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">Brand Name *</label>
                            <input
                                value={data.brand_name}
                                onChange={(e) => setData('brand_name', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.brand_name && <p className="mt-1 text-sm text-red-500">{errors.brand_name}</p>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">Website Link</label>
                            <input
                                type="url"
                                value={data.website_link}
                                onChange={(e) => setData('website_link', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.website_link && <p className="mt-1 text-sm text-red-500">{errors.website_link}</p>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">Client Email</label>
                            <input
                                type="email"
                                value={data.client_email}
                                onChange={(e) => setData('client_email', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.client_email && <p className="mt-1 text-sm text-red-500">{errors.client_email}</p>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">Client Phone</label>
                            <input
                                type="tel"
                                value={data.client_phone}
                                onChange={(e) => setData('client_phone', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.client_phone && <p className="mt-1 text-sm text-red-500">{errors.client_phone}</p>}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">Status *</label>
                            <select
                                value={data.status}
                                onChange={(e) => setData('status', e.target.value as 'active' | 'inactive')}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                            {errors.status && <p className="mt-1 text-sm text-red-500">{errors.status}</p>}
                        </div>

                        <div className="flex items-center gap-3 md:col-span-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
                            >
                                {processing ? 'Updating...' : 'Update Master Sheet'}
                            </button>

                            <Link
                                href={`/master-sheets/${masterSheet.id}`}
                                className="rounded-lg border px-5 py-2.5 text-sm font-medium hover:bg-muted"
                            >
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

EditMasterSheet.layout = {
    breadcrumbs: [
        { title: 'Master Sheet', href: '/master-sheets' },
        { title: 'Edit', href: '#' },
    ],
};
