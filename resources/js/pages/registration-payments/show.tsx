import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Trash2, ArrowLeft, Download } from 'lucide-react';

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
    canManage: boolean;
}

export default function ShowRegistrationPayment({
    registrationPayment,
    canManage,
}: Props) {
    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this record?')) {
            router.delete(
                `/registration-payments/${registrationPayment.id}`,
            );
        }
    };

    const details = [
        { label: 'Client ID', value: registrationPayment.client_id },
        { label: 'Client Name', value: registrationPayment.client_name },
        { label: 'Month', value: registrationPayment.month },
        { label: 'Joining Date', value: registrationPayment.joining_date },
        { label: 'Brand Name', value: registrationPayment.brand_name },
        { label: 'Domain Agent', value: registrationPayment.domain_agent || '-' },
        { label: 'Domain Cost (BDT)', value: `৳ ${registrationPayment.domain_cost}` },
        { label: 'Hosting Agent', value: registrationPayment.hosting_agent || '-' },
        { label: 'Hosting Cost (BDT)', value: `৳ ${registrationPayment.hosting_cost}` },
        { label: 'Validity Duration', value: registrationPayment.validity_duration },
        { label: 'Expiry Date', value: registrationPayment.expiry_date },
        { label: 'Total Amount (BDT)', value: `৳ ${registrationPayment.total_amount}` },
        { label: 'Entry Date', value: registrationPayment.entry_date },
    ];

    return (
        <>
            <Head title="Registration & Payment Details" />

            <div className="flex flex-1 flex-col gap-6 p-4">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-semibold">
                            Registration & Payment Details
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            View client registration and payment information.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <Link
                            href="/registration-payments"
                            className="inline-flex items-center gap-2 rounded-lg border border-input px-4 py-2 text-sm font-medium hover:bg-muted"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back
                        </Link>

                        <a
                            href={`/registration-payments/${registrationPayment.id}/download`}
                            className="inline-flex items-center gap-2 rounded-lg border border-input px-4 py-2 text-sm font-medium hover:bg-muted"
                        >
                            <Download className="h-4 w-4" />
                            Download PDF
                        </a>

                        {canManage && (
                            <>
                                <Link
                                    href={`/registration-payments/${registrationPayment.id}/edit`}
                                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                                >
                                    <Pencil className="h-4 w-4" />
                                    Edit
                                </Link>

                                <button
                                    type="button"
                                    onClick={handleDelete}
                                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                                >
                                    <Trash2 className="h-4 w-4" />
                                    Delete
                                </button>
                            </>
                        )}
                    </div>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6">
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold">
                            Client Information
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Registration and payment record details.
                        </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {details.map((item) => (
                            <div
                                key={item.label}
                                className="rounded-lg border border-sidebar-border/70 p-4"
                            >
                                <p className="mb-2 text-sm text-muted-foreground">
                                    {item.label}
                                </p>
                                <p className="break-words text-sm font-semibold">
                                    {item.value}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

ShowRegistrationPayment.layout = {
    breadcrumbs: [
        {
            title: 'Registration & Payment',
            href: '/registration-payments',
        },
        {
            title: 'Details',
            href: '#',
        },
    ],
};
