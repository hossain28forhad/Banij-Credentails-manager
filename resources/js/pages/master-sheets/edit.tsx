import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import {
    ArrowLeft,
    Building2,
    Globe,
    Mail,
    Phone,
    Save,
    ShieldCheck,
    Tag,
    User,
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

    const inputClass =
        'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:focus:border-orange-500 dark:focus:ring-orange-950';

    const labelClass =
        'mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300';

    const errorClass = 'mt-1.5 text-xs font-medium text-red-500';

    return (
        <>
            <Head title={`Edit - ${masterSheet.brand_name}`} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3">
                        <div className="rounded-xl bg-orange-100 p-3 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
                            <Building2 className="size-6" />
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                                Edit Master Sheet
                            </h1>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Update client and brand information.
                            </p>
                        </div>
                    </div>

                    <Link
                        href={`/master-sheets/${masterSheet.id}`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
                    >
                        <ArrowLeft className="size-4" />
                        Back to Details
                    </Link>
                </div>

                {/* Form Card */}
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <div className="border-b border-orange-100 bg-gradient-to-r from-orange-50 to-amber-50 px-6 py-5 dark:border-gray-800 dark:from-orange-950/30 dark:to-amber-950/20">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-white p-2 text-orange-600 shadow-sm dark:bg-gray-800">
                                <Tag className="size-5" />
                            </div>
                            <div>
                                <h2 className="font-semibold text-gray-900 dark:text-white">
                                    Client Information
                                </h2>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    Fields marked with * are required.
                                </p>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={submit} className="space-y-6 p-6">
                        <div className="grid gap-5 md:grid-cols-2">
                            {/* DF ID */}
                            <div>
                                <label className={labelClass}>DF ID *</label>
                                <input
                                    value={data.df_id}
                                    onChange={(e) => setData('df_id', e.target.value)}
                                    placeholder="Enter DF ID"
                                    className={inputClass}
                                />
                                {errors.df_id && (
                                    <p className={errorClass}>{errors.df_id}</p>
                                )}
                            </div>

                            {/* Client Name */}
                            <div>
                                <label className={labelClass}>Client Name *</label>
                                <div className="relative">
                                    <User className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
                                    <input
                                        value={data.client_name}
                                        onChange={(e) => setData('client_name', e.target.value)}
                                        placeholder="Enter client name"
                                        className={`${inputClass} pl-10`}
                                    />
                                </div>
                                {errors.client_name && (
                                    <p className={errorClass}>{errors.client_name}</p>
                                )}
                            </div>

                            {/* Brand Name */}
                            <div>
                                <label className={labelClass}>Brand Name *</label>
                                <div className="relative">
                                    <Building2 className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
                                    <input
                                        value={data.brand_name}
                                        onChange={(e) => setData('brand_name', e.target.value)}
                                        placeholder="Enter brand name"
                                        className={`${inputClass} pl-10`}
                                    />
                                </div>
                                {errors.brand_name && (
                                    <p className={errorClass}>{errors.brand_name}</p>
                                )}
                            </div>

                            {/* Website */}
                            <div>
                                <label className={labelClass}>Website Link</label>
                                <div className="relative">
                                    <Globe className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="url"
                                        value={data.website_link}
                                        onChange={(e) => setData('website_link', e.target.value)}
                                        placeholder="https://example.com"
                                        className={`${inputClass} pl-10`}
                                    />
                                </div>
                                {errors.website_link && (
                                    <p className={errorClass}>{errors.website_link}</p>
                                )}
                            </div>

                            {/* Email */}
                            <div>
                                <label className={labelClass}>Client Email</label>
                                <div className="relative">
                                    <Mail className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="email"
                                        value={data.client_email}
                                        onChange={(e) => setData('client_email', e.target.value)}
                                        placeholder="client@example.com"
                                        className={`${inputClass} pl-10`}
                                    />
                                </div>
                                {errors.client_email && (
                                    <p className={errorClass}>{errors.client_email}</p>
                                )}
                            </div>

                            {/* Phone */}
                            <div>
                                <label className={labelClass}>Client Phone</label>
                                <div className="relative">
                                    <Phone className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="tel"
                                        value={data.client_phone}
                                        onChange={(e) => setData('client_phone', e.target.value)}
                                        placeholder="Enter phone number"
                                        className={`${inputClass} pl-10`}
                                    />
                                </div>
                                {errors.client_phone && (
                                    <p className={errorClass}>{errors.client_phone}</p>
                                )}
                            </div>

                            {/* Status */}
                            <div>
                                <label className={labelClass}>Status *</label>
                                <div className="relative">
                                    <ShieldCheck className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
                                    <select
                                        value={data.status}
                                        onChange={(e) =>
                                            setData('status', e.target.value as 'active' | 'inactive')
                                        }
                                        className={`${inputClass} pl-10`}
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>
                                {errors.status && (
                                    <p className={errorClass}>{errors.status}</p>
                                )}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end dark:border-gray-800">
                            <Link
                                href={`/master-sheets/${masterSheet.id}`}
                                className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-orange-200 transition hover:from-orange-600 hover:to-amber-600 disabled:cursor-not-allowed disabled:opacity-50 dark:shadow-none"
                            >
                                <Save className="size-4" />
                                {processing ? 'Updating...' : 'Update Master Sheet'}
                            </button>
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