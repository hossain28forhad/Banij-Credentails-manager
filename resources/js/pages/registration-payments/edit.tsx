import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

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

    return (
        <>
            <Head title="Edit Registration & Payment" />

            <div className="flex flex-1 flex-col gap-6 p-4">
                <div>
                    <h1 className="text-2xl font-semibold">
                        Edit Registration & Payment
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Update client registration and payment information.
                    </p>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6">
                    <form
                        onSubmit={submit}
                        className="grid gap-5 md:grid-cols-2"
                    >
                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Client ID *
                            </label>
                            <input
                                value={data.client_id}
                                onChange={(e) => setData('client_id', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.client_id && (
                                <p className="mt-1 text-sm text-red-500">{errors.client_id}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Client Name *
                            </label>
                            <input
                                value={data.client_name}
                                onChange={(e) => setData('client_name', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.client_name && (
                                <p className="mt-1 text-sm text-red-500">{errors.client_name}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Month *
                            </label>
                            <input
                                value={data.month}
                                onChange={(e) => setData('month', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.month && (
                                <p className="mt-1 text-sm text-red-500">{errors.month}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Joining Date *
                            </label>
                            <input
                                type="date"
                                value={data.joining_date}
                                onChange={(e) => setData('joining_date', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.joining_date && (
                                <p className="mt-1 text-sm text-red-500">{errors.joining_date}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Brand Name *
                            </label>
                            <input
                                value={data.brand_name}
                                onChange={(e) => setData('brand_name', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.brand_name && (
                                <p className="mt-1 text-sm text-red-500">{errors.brand_name}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Domain Agent
                            </label>
                            <input
                                value={data.domain_agent}
                                onChange={(e) => setData('domain_agent', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.domain_agent && (
                                <p className="mt-1 text-sm text-red-500">{errors.domain_agent}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Domain Cost (BDT) *
                            </label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={data.domain_cost}
                                onChange={(e) => setData('domain_cost', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.domain_cost && (
                                <p className="mt-1 text-sm text-red-500">{errors.domain_cost}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Hosting Agent
                            </label>
                            <input
                                value={data.hosting_agent}
                                onChange={(e) => setData('hosting_agent', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.hosting_agent && (
                                <p className="mt-1 text-sm text-red-500">{errors.hosting_agent}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Hosting Cost (BDT) *
                            </label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={data.hosting_cost}
                                onChange={(e) => setData('hosting_cost', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.hosting_cost && (
                                <p className="mt-1 text-sm text-red-500">{errors.hosting_cost}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Validity Duration *
                            </label>
                            <input
                                value={data.validity_duration}
                                onChange={(e) => setData('validity_duration', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.validity_duration && (
                                <p className="mt-1 text-sm text-red-500">{errors.validity_duration}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Expiry Date *
                            </label>
                            <input
                                type="date"
                                value={data.expiry_date}
                                onChange={(e) => setData('expiry_date', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.expiry_date && (
                                <p className="mt-1 text-sm text-red-500">{errors.expiry_date}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Total Amount (BDT) *
                            </label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={data.total_amount}
                                onChange={(e) => setData('total_amount', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.total_amount && (
                                <p className="mt-1 text-sm text-red-500">{errors.total_amount}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Entry Date *
                            </label>
                            <input
                                type="date"
                                value={data.entry_date}
                                onChange={(e) => setData('entry_date', e.target.value)}
                                className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.entry_date && (
                                <p className="mt-1 text-sm text-red-500">{errors.entry_date}</p>
                            )}
                        </div>

                        <div className="flex items-center gap-3 pt-4 md:col-span-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
                            >
                                {processing ? 'Updating...' : 'Update Registration'}
                            </button>

                            <Link
                                href={`/registration-payments/${registrationPayment.id}`}
                                className="rounded-lg border border-input px-5 py-2 text-sm font-medium hover:bg-muted"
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