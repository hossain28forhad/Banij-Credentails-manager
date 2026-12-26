
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import {
    Database,
    ArrowLeft,
    Save,
    User,
    Building2,
    Globe,
    Mail,
    Phone,
    ShieldCheck,
} from 'lucide-react';

export default function CreateMasterSheet() {
    const { data, setData, post, processing, errors } = useForm({
        df_id: '',
        client_name: '',
        brand_name: '',
        website_link: '',
        client_email: '',
        client_phone: '',
        status: 'active',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/master-sheets');
    };

    const inputClass =
        'w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20';

    return (
        <>
            <Head title="Create Master Sheet" />

            <div className="flex flex-1 flex-col gap-6 p-4">

                {/* Header */}
                <div className="rounded-2xl bg-gradient-to-r from-orange-600 to-amber-500 p-6 text-white shadow-lg shadow-orange-200/50 dark:shadow-none">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-white/20 p-3">
                                <Database className="h-8 w-8" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold">
                                    Create Master Sheet
                                </h1>
                                <p className="mt-1 text-sm text-orange-50">
                                    Add new client and brand information.
                                </p>
                            </div>
                        </div>

                        <Link
                            href="/master-sheets"
                            className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/25"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to List
                        </Link>
                    </div>
                </div>

                {/* Form */}
                <div className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm dark:border-orange-900/40 dark:bg-card">
                    <div className="flex items-center gap-3 border-b border-orange-100 bg-orange-50/70 px-6 py-5 dark:border-orange-900/40 dark:bg-orange-950/20">
                        <div className="rounded-lg bg-orange-100 p-2 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
                            <Building2 className="h-5 w-5" />
                        </div>
                        <div>
                            <h2 className="font-semibold">Client Information</h2>
                            <p className="text-xs text-muted-foreground">
                                Enter the required client details below.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={submit} className="p-6">
                        <div className="mb-6">
                            <h3 className="mb-4 text-sm font-bold text-orange-700 dark:text-orange-400">
                                Basic Information
                            </h3>

                            <div className="grid gap-5 md:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        DF ID <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <Database className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                                        <input
                                            value={data.df_id}
                                            onChange={(e) => setData('df_id', e.target.value)}
                                            className={`${inputClass} pl-10`}
                                            placeholder="Enter DF ID"
                                        />
                                    </div>
                                    {errors.df_id && (
                                        <p className="mt-1.5 text-sm text-red-500">{errors.df_id}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Client Name <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <User className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                                        <input
                                            value={data.client_name}
                                            onChange={(e) => setData('client_name', e.target.value)}
                                            className={`${inputClass} pl-10`}
                                            placeholder="Enter client name"
                                        />
                                    </div>
                                    {errors.client_name && (
                                        <p className="mt-1.5 text-sm text-red-500">{errors.client_name}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Brand Name <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <Building2 className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                                        <input
                                            value={data.brand_name}
                                            onChange={(e) => setData('brand_name', e.target.value)}
                                            className={`${inputClass} pl-10`}
                                            placeholder="Enter brand name"
                                        />
                                    </div>
                                    {errors.brand_name && (
                                        <p className="mt-1.5 text-sm text-red-500">{errors.brand_name}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Status <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <ShieldCheck className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                                        <select
                                            value={data.status}
                                            onChange={(e) => setData('status', e.target.value)}
                                            className={`${inputClass} pl-10`}
                                        >
                                            <option value="active">Active</option>
                                            <option value="inactive">Inactive</option>
                                        </select>
                                    </div>
                                    {errors.status && (
                                        <p className="mt-1.5 text-sm text-red-500">{errors.status}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="mb-6 border-t border-orange-100 pt-6 dark:border-orange-900/40">
                            <h3 className="mb-4 text-sm font-bold text-orange-700 dark:text-orange-400">
                                Contact Information
                            </h3>

                            <div className="grid gap-5 md:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Website Link
                                    </label>
                                    <div className="relative">
                                        <Globe className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                                        <input
                                            type="url"
                                            value={data.website_link}
                                            onChange={(e) => setData('website_link', e.target.value)}
                                            className={`${inputClass} pl-10`}
                                            placeholder="https://example.com"
                                        />
                                    </div>
                                    {errors.website_link && (
                                        <p className="mt-1.5 text-sm text-red-500">{errors.website_link}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Client Email
                                    </label>
                                    <div className="relative">
                                        <Mail className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                                        <input
                                            type="email"
                                            value={data.client_email}
                                            onChange={(e) => setData('client_email', e.target.value)}
                                            className={`${inputClass} pl-10`}
                                            placeholder="client@example.com"
                                        />
                                    </div>
                                    {errors.client_email && (
                                        <p className="mt-1.5 text-sm text-red-500">{errors.client_email}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        Client Phone
                                    </label>
                                    <div className="relative">
                                        <Phone className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
                                        <input
                                            type="tel"
                                            value={data.client_phone}
                                            onChange={(e) => setData('client_phone', e.target.value)}
                                            className={`${inputClass} pl-10`}
                                            placeholder="Enter phone number"
                                        />
                                    </div>
                                    {errors.client_phone && (
                                        <p className="mt-1.5 text-sm text-red-500">{errors.client_phone}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-orange-100 pt-6 dark:border-orange-900/40">
                            <Link
                                href="/master-sheets"
                                className="rounded-lg border px-5 py-2.5 text-sm font-medium transition hover:bg-muted"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-200 transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50 dark:shadow-none"
                            >
                                <Save className="h-4 w-4" />
                                {processing ? 'Creating...' : 'Create Master Sheet'}
                            </button>
                        </div>
                    </form>
                </div>

                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-orange-500" />
                    Fields marked with * are required.
                </p>
            </div>
        </>
    );
}

CreateMasterSheet.layout = {
    breadcrumbs: [
        { title: 'Master Sheet', href: '/master-sheets' },
        { title: 'Create', href: '/master-sheets/create' },
    ],
};
