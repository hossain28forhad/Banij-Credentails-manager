
import { Head, Link, router } from '@inertiajs/react';
import {
    Pencil,
    Trash2,
    ArrowLeft,
    Download,
    Building2,
    CalendarDays,
    CreditCard,
    Globe,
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

    const sections = [
        {
            title: 'Client Information',
            description: 'Basic client and brand details.',
            icon: Building2,
            fields: [
                {
                    label: 'Client ID',
                    value: registrationPayment.client_id,
                    icon: User,
                },
                {
                    label: 'Client Name',
                    value: registrationPayment.client_name,
                    icon: User,
                },
                {
                    label: 'Brand Name',
                    value: registrationPayment.brand_name,
                    icon: Building2,
                },
                {
                    label: 'Month',
                    value: registrationPayment.month,
                    icon: CalendarDays,
                },
            ],
        },
        {
            title: 'Domain & Hosting Details',
            description: 'Domain and hosting agent information and costs.',
            icon: Globe,
            fields: [
                {
                    label: 'Domain Agent',
                    value: registrationPayment.domain_agent || '-',
                    icon: Globe,
                },
                {
                    label: 'Domain Cost (BDT)',
                    value: `৳ ${registrationPayment.domain_cost}`,
                    icon: Wallet,
                },
                {
                    label: 'Hosting Agent',
                    value: registrationPayment.hosting_agent || '-',
                    icon: Globe,
                },
                {
                    label: 'Hosting Cost (BDT)',
                    value: `৳ ${registrationPayment.hosting_cost}`,
                    icon: Wallet,
                },
            ],
        },
        {
            title: 'Payment & Validity',
            description: 'Registration dates, validity and payment summary.',
            icon: CreditCard,
            fields: [
                {
                    label: 'Joining Date',
                    value: registrationPayment.joining_date,
                    icon: CalendarDays,
                },
                {
                    label: 'Validity Duration',
                    value: registrationPayment.validity_duration,
                    icon: CalendarDays,
                },
                {
                    label: 'Expiry Date',
                    value: registrationPayment.expiry_date,
                    icon: CalendarDays,
                },
                {
                    label: 'Entry Date',
                    value: registrationPayment.entry_date,
                    icon: CalendarDays,
                },
                {
                    label: 'Total Amount (BDT)',
                    value: `৳ ${registrationPayment.total_amount}`,
                    icon: Wallet,
                },
            ],
        },
    ];

    return (
        <>
            <Head title="Registration & Payment Details" />

            <div className="flex flex-1 flex-col gap-6 p-4">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-orange-600">
                            <CreditCard className="h-4 w-4" />
                            Registration & Payment
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight">
                            Registration & Payment Details
                        </h1>

                        <p className="mt-1 text-sm text-muted-foreground">
                            View client registration and payment information.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <Link
                            href="/registration-payments"
                            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back
                        </Link>

                        <a
                            href={`/registration-payments/${registrationPayment.id}/download`}
                            className="inline-flex items-center gap-2 rounded-lg border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm font-medium text-orange-700 transition-colors hover:bg-orange-100 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-400 dark:hover:bg-orange-950"
                        >
                            <Download className="h-4 w-4" />
                            Download PDF
                        </a>

                        {canManage && (
                            <>
                                <Link
                                    href={`/registration-payments/${registrationPayment.id}/edit`}
                                    className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700"
                                >
                                    <Pencil className="h-4 w-4" />
                                    Edit
                                </Link>

                                <button
                                    type="button"
                                    onClick={handleDelete}
                                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700"
                                >
                                    <Trash2 className="h-4 w-4" />
                                    Delete
                                </button>
                            </>
                        )}
                    </div>
                </div>

                {/* Record Summary */}
                <div className="overflow-hidden rounded-xl border border-orange-200 bg-gradient-to-r from-orange-50 to-white dark:border-orange-900/60 dark:from-orange-950/30 dark:to-background">
                    <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600 dark:bg-orange-900/50 dark:text-orange-400">
                                <Building2 className="h-6 w-6" />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold">
                                    {registrationPayment.client_name}
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    {registrationPayment.brand_name}
                                </p>
                            </div>
                        </div>

                        <div className="sm:text-right">
                            <p className="text-sm text-muted-foreground">
                                Total Amount
                            </p>
                            <p className="text-2xl font-bold text-orange-600">
                                ৳ {registrationPayment.total_amount}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Details Sections */}
                {sections.map((section) => {
                    const SectionIcon = section.icon;

                    return (
                        <div
                            key={section.title}
                            className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-card shadow-sm"
                        >
                            <div className="flex items-center gap-3 border-b border-sidebar-border/70 px-5 py-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400">
                                    <SectionIcon className="h-5 w-5" />
                                </div>

                                <div>
                                    <h2 className="font-semibold">
                                        {section.title}
                                    </h2>
                                    <p className="text-sm text-muted-foreground">
                                        {section.description}
                                    </p>
                                </div>
                            </div>

                            <div className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
                                {section.fields.map((field) => {
                                    const FieldIcon = field.icon;

                                    return (
                                        <div
                                            key={field.label}
                                            className="rounded-lg border border-sidebar-border/70 bg-background p-4 transition-colors hover:border-orange-300 dark:hover:border-orange-800"
                                        >
                                            <div className="mb-3 flex items-center gap-2">
                                                <FieldIcon className="h-4 w-4 text-orange-600" />
                                                <p className="text-sm text-muted-foreground">
                                                    {field.label}
                                                </p>
                                            </div>

                                            <p className="break-words text-sm font-semibold">
                                                {field.value}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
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
