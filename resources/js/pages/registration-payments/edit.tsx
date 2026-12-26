import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import {
    ArrowLeft,
    Building2,
    CalendarDays,
    CreditCard,
    Globe,
    Save,
    User,
    Wallet,
} from 'lucide-react';

interface RegistrationPayment {
    id: number;
    client_id: string;
    client_name: string;
    month: string;
    joining_date: string;
    brand_name: string;
    domain_agent: string | null;
    domain_cost: string;
    hosting_agent: string | null;
    hosting_cost: string;
    validity_duration: string;
    expiry_date: string;
    total_amount: string;
    entry_date: string;
}

interface Props {
    registrationPayment: RegistrationPayment;
}

export default function EditRegistrationPayment({
    registrationPayment,
}: Props) {
    const { data, setData, put, processing, errors } = useForm({
        client_id: registrationPayment.client_id,
        client_name: registrationPayment.client_name,
        month: registrationPayment.month,
        joining_date: registrationPayment.joining_date.substring(0, 10),
        brand_name: registrationPayment.brand_name,
        domain_agent: registrationPayment.domain_agent ?? '',
        domain_cost: registrationPayment.domain_cost,
        hosting_agent: registrationPayment.hosting_agent ?? '',
        hosting_cost: registrationPayment.hosting_cost,
        validity_duration: registrationPayment.validity_duration,
        expiry_date: registrationPayment.expiry_date.substring(0, 10),
        total_amount: registrationPayment.total_amount,
        entry_date: registrationPayment.entry_date.substring(0, 10),
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();

        put(`/registration-payments/${registrationPayment.id}`);
    };

    const inputClass =
        'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:focus:border-orange-500 dark:focus:ring-orange-950';

    const labelClass =
        'mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300';

    const errorClass = 'mt-1.5 text-xs font-medium text-red-500';

    return (
        <>
            <Head title="Edit Registration & Payment" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3">
                        <div className="rounded-xl bg-orange-100 p-3 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
                            <CreditCard className="size-6" />
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                                Edit Registration & Payment
                            </h1>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Update client registration and payment information.
                            </p>
                        </div>
                    </div>

                    <Link
                        href={`/registration-payments/${registrationPayment.id}`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
                    >
                        <ArrowLeft className="size-4" />
                        Back to Details
                    </Link>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    {/* Client Information */}
                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-center gap-3 border-b border-orange-100 bg-orange-50/70 px-6 py-4 dark:border-gray-800 dark:bg-orange-950/20">
                            <div className="rounded-lg bg-white p-2 text-orange-600 shadow-sm dark:bg-gray-800">
                                <User className="size-5" />
                            </div>
                            <div>
                                <h2 className="font-semibold text-gray-900 dark:text-white">
                                    Client Information
                                </h2>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    Basic client and brand details.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 p-6 md:grid-cols-2">
                            <div>
                                <label className={labelClass}>Client ID *</label>
                                <input
                                    value={data.client_id}
                                    onChange={(e) => setData('client_id', e.target.value)}
                                    className={inputClass}
                                />
                                {errors.client_id && <p className={errorClass}>{errors.client_id}</p>}
                            </div>

                            <div>
                                <label className={labelClass}>Client Name *</label>
                                <input
                                    value={data.client_name}
                                    onChange={(e) => setData('client_name', e.target.value)}
                                    className={inputClass}
                                />
                                {errors.client_name && <p className={errorClass}>{errors.client_name}</p>}
                            </div>

                            <div>
                                <label className={labelClass}>Month *</label>
                                <input
                                    value={data.month}
                                    onChange={(e) => setData('month', e.target.value)}
                                    className={inputClass}
                                />
                                {errors.month && <p className={errorClass}>{errors.month}</p>}
                            </div>

                            <div>
                                <label className={labelClass}>Joining Date *</label>
                                <div className="relative">
                                    <CalendarDays className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="date"
                                        value={data.joining_date}
                                        onChange={(e) => setData('joining_date', e.target.value)}
                                        className={`${inputClass} pl-10`}
                                    />
                                </div>
                                {errors.joining_date && <p className={errorClass}>{errors.joining_date}</p>}
                            </div>

                            <div className="md:col-span-2">
                                <label className={labelClass}>Brand Name *</label>
                                <div className="relative">
                                    <Building2 className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400" />
                                    <input
                                        value={data.brand_name}
                                        onChange={(e) => setData('brand_name', e.target.value)}
                                        className={`${inputClass} pl-10`}
                                    />
                                </div>
                                {errors.brand_name && <p className={errorClass}>{errors.brand_name}</p>}
                            </div>
                        </div>
                    </div>

                    {/* Domain & Hosting */}
                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-center gap-3 border-b border-orange-100 bg-orange-50/70 px-6 py-4 dark:border-gray-800 dark:bg-orange-950/20">
                            <div className="rounded-lg bg-white p-2 text-orange-600 shadow-sm dark:bg-gray-800">
                                <Globe className="size-5" />
                            </div>
                            <div>
                                <h2 className="font-semibold text-gray-900 dark:text-white">
                                    Domain & Hosting Details
                                </h2>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    Agent and service cost information.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 p-6 md:grid-cols-2">
                            <div>
                                <label className={labelClass}>Domain Agent</label>
                                <input
                                    value={data.domain_agent}
                                    onChange={(e) => setData('domain_agent', e.target.value)}
                                    className={inputClass}
                                />
                                {errors.domain_agent && <p className={errorClass}>{errors.domain_agent}</p>}
                            </div>

                            <div>
                                <label className={labelClass}>Domain Cost (BDT) *</label>
                                <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={data.domain_cost}
                                    onChange={(e) => setData('domain_cost', e.target.value)}
                                    className={inputClass}
                                />
                                {errors.domain_cost && <p className={errorClass}>{errors.domain_cost}</p>}
                            </div>

                            <div>
                                <label className={labelClass}>Hosting Agent</label>
                                <input
                                    value={data.hosting_agent}
                                    onChange={(e) => setData('hosting_agent', e.target.value)}
                                    className={inputClass}
                                />
                                {errors.hosting_agent && <p className={errorClass}>{errors.hosting_agent}</p>}
                            </div>

                            <div>
                                <label className={labelClass}>Hosting Cost (BDT) *</label>
                                <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={data.hosting_cost}
                                    onChange={(e) => setData('hosting_cost', e.target.value)}
                                    className={inputClass}
                                />
                                {errors.hosting_cost && <p className={errorClass}>{errors.hosting_cost}</p>}
                            </div>
                        </div>
                    </div>

                    {/* Payment & Validity */}
                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-center gap-3 border-b border-orange-100 bg-orange-50/70 px-6 py-4 dark:border-gray-800 dark:bg-orange-950/20">
                            <div className="rounded-lg bg-white p-2 text-orange-600 shadow-sm dark:bg-gray-800">
                                <Wallet className="size-5" />
                            </div>
                            <div>
                                <h2 className="font-semibold text-gray-900 dark:text-white">
                                    Payment & Validity
                                </h2>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    Update payment amount and validity dates.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 p-6 md:grid-cols-2">
                            <div>
                                <label className={labelClass}>Validity Duration *</label>
                                <input
                                    value={data.validity_duration}
                                    onChange={(e) => setData('validity_duration', e.target.value)}
                                    className={inputClass}
                                />
                                {errors.validity_duration && <p className={errorClass}>{errors.validity_duration}</p>}
                            </div>

                            <div>
                                <label className={labelClass}>Expiry Date *</label>
                                <input
                                    type="date"
                                    value={data.expiry_date}
                                    onChange={(e) => setData('expiry_date', e.target.value)}
                                    className={inputClass}
                                />
                                {errors.expiry_date && <p className={errorClass}>{errors.expiry_date}</p>}
                            </div>

                            <div>
                                <label className={labelClass}>Total Amount (BDT) *</label>
                                <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={data.total_amount}
                                    onChange={(e) => setData('total_amount', e.target.value)}
                                    className={inputClass}
                                />
                                {errors.total_amount && <p className={errorClass}>{errors.total_amount}</p>}
                            </div>

                            <div>
                                <label className={labelClass}>Entry Date *</label>
                                <input
                                    type="date"
                                    value={data.entry_date}
                                    onChange={(e) => setData('entry_date', e.target.value)}
                                    className={inputClass}
                                />
                                {errors.entry_date && <p className={errorClass}>{errors.entry_date}</p>}
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col-reverse gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row sm:justify-end dark:border-gray-800 dark:bg-gray-900">
                        <Link
                            href={`/registration-payments/${registrationPayment.id}`}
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
                            {processing ? 'Updating...' : 'Update Registration'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}

EditRegistrationPayment.layout = {
    breadcrumbs: [
        {
            title: 'Registration & Payment',
            href: '/registration-payments',
        },
        {
            title: 'Edit',
            href: '#',
        },
    ],
};
