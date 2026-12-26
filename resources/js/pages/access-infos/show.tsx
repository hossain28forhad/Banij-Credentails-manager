import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    Pencil,
    Eye,
    EyeOff,
    Download,
    Globe,
    Building2,
    Fingerprint,
    Server,
    ShieldCheck,
    LockKeyhole,
    Mail,
    ExternalLink,
} from 'lucide-react';
import { useState } from 'react';

interface MasterSheet {
    df_id: string;
    brand_name: string;
    website_link: string | null;
}

interface AccessInfo {
    id: number;
    domain_url: string | null;
    domain_email: string | null;
    hosting_email: string | null;
    website_url: string | null;
    banij_login_url: string | null;
    email: string | null;
    master_sheet: MasterSheet;
}

interface Passwords {
    domain_password: string | null;
    hosting_password: string | null;
    password: string | null;
}

interface Props {
    accessInfo: AccessInfo;
    canManage: boolean;
}

export default function Show({ accessInfo, canManage }: Props) {
    const [passwords, setPasswords] = useState<Passwords | null>(null);
    const [visible, setVisible] = useState<Record<string, boolean>>({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const toggleVisibility = async (field: keyof Passwords) => {
        if (visible[field]) {
            setVisible((prev) => ({ ...prev, [field]: false }));
            return;
        }

        if (!passwords) {
            try {
                setLoading(true);
                setError('');

                const response = await fetch(
                    `/access-info/${accessInfo.id}/passwords`,
                    {
                        headers: {
                            Accept: 'application/json',
                            'X-Requested-With': 'XMLHttpRequest',
                        },
                        credentials: 'same-origin',
                    }
                );

                if (!response.ok) {
                    throw new Error('Unable to retrieve passwords.');
                }

                const result: Passwords = await response.json();
                setPasswords(result);

                setVisible((prev) => ({ ...prev, [field]: true }));
            } catch {
                setError('Failed to retrieve password. Please try again.');
            } finally {
                setLoading(false);
            }

            return;
        }

        setVisible((prev) => ({ ...prev, [field]: true }));
    };

    const detail = (
        label: string,
        value: string | null | undefined,
        icon?: React.ElementType,
    ) => {
        const Icon = icon;

        return (
            <div className="min-w-0 rounded-lg border border-sidebar-border/70 bg-background p-4 transition-colors hover:border-orange-300 dark:hover:border-orange-800">
                <div className="mb-3 flex items-center gap-2">
                    {Icon && (
                        <Icon className="h-4 w-4 shrink-0 text-orange-600" />
                    )}
                    <p className="text-sm text-muted-foreground">{label}</p>
                </div>

                <p className="break-all text-sm font-semibold">
                    {value || '-'}
                </p>
            </div>
        );
    };

    const passwordField = (label: string, field: keyof Passwords) => (
        <div className="min-w-0 rounded-lg border border-sidebar-border/70 bg-background p-4 transition-colors hover:border-orange-300 dark:hover:border-orange-800">
            <div className="mb-3 flex items-center gap-2">
                <LockKeyhole className="h-4 w-4 text-orange-600" />
                <p className="text-sm text-muted-foreground">{label}</p>
            </div>

            <div className="flex min-w-0 items-center gap-3">
                <p className="min-w-0 flex-1 break-all text-sm font-semibold">
                    {visible[field]
                        ? passwords?.[field] || '-'
                        : '••••••••••••'}
                </p>

                <button
                    type="button"
                    onClick={() => toggleVisibility(field)}
                    disabled={loading}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sidebar-border/70 text-muted-foreground transition-colors hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600 disabled:opacity-50 dark:hover:border-orange-800 dark:hover:bg-orange-950/40"
                    title={visible[field] ? 'Hide password' : 'Show password'}
                >
                    {visible[field] ? (
                        <EyeOff className="h-4 w-4" />
                    ) : (
                        <Eye className="h-4 w-4" />
                    )}
                </button>
            </div>
        </div>
    );

    const sections = [
        {
            title: 'Master Sheet Information',
            description: 'Linked client and website information.',
            icon: Building2,
            fields: [
                detail('DF ID', accessInfo.master_sheet?.df_id, Fingerprint),
                detail('Brand Name', accessInfo.master_sheet?.brand_name, Building2),
                detail('Website URL', accessInfo.master_sheet?.website_link, Globe),
            ],
        },
        {
            title: 'Domain Information',
            description: 'Domain provider and account credentials.',
            icon: Globe,
            fields: [
                detail('Domain URL', accessInfo.domain_url, Globe),
                detail('Domain Email', accessInfo.domain_email, Mail),
                passwordField('Domain Password', 'domain_password'),
            ],
        },
        {
            title: 'Hosting Information',
            description: 'Hosting account and credentials.',
            icon: Server,
            fields: [
                detail('Hosting Email', accessInfo.hosting_email, Mail),
                passwordField('Hosting Password', 'hosting_password'),
            ],
        },
        {
            title: 'Website Login Information',
            description: 'Website login links and account credentials.',
            icon: ShieldCheck,
            fields: [
                detail('Website URL', accessInfo.website_url, Globe),
                detail('Banij Login URL', accessInfo.banij_login_url, ExternalLink),
                detail('Banij Login Email', accessInfo.email, Mail),
                passwordField('Banij Login Password', 'password'),
            ],
        },
    ];

    return (
        <>
            <Head title="View Access Info" />

            <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 p-4">
                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <Link
                            href="/access-info"
                            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-orange-600"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Access Info
                        </Link>

                        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-orange-600">
                            <Fingerprint className="h-4 w-4" />
                            Website Management
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight">
                            Access Info Details
                        </h1>

                        <p className="mt-1 text-sm text-muted-foreground">
                            View website access information and credentials.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        {canManage && (
                            <Link
                                href={`/access-info/${accessInfo.id}/edit`}
                                className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700"
                            >
                                <Pencil className="h-4 w-4" />
                                Edit
                            </Link>
                        )}

                        <a
                            href={`/access-info/${accessInfo.id}/pdf`}
                            className="inline-flex items-center gap-2 rounded-lg border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm font-medium text-orange-700 transition-colors hover:bg-orange-100 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-400 dark:hover:bg-orange-950"
                        >
                            <Download className="h-4 w-4" />
                            Download PDF
                        </a>
                    </div>
                </div>

                {/* Client Summary */}
                <div className="overflow-hidden rounded-xl border border-orange-200 bg-gradient-to-r from-orange-50 to-white dark:border-orange-900/60 dark:from-orange-950/30 dark:to-background">
                    <div className="flex items-center gap-4 p-5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600 dark:bg-orange-900/50 dark:text-orange-400">
                            <Building2 className="h-6 w-6" />
                        </div>

                        <div className="min-w-0">
                            <h2 className="text-lg font-bold">
                                {accessInfo.master_sheet?.brand_name || 'Access Information'}
                            </h2>
                            <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                                <Fingerprint className="h-4 w-4" />
                                DF ID: {accessInfo.master_sheet?.df_id || '-'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Error */}
                {error && (
                    <div className="rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
                        {error}
                    </div>
                )}

                {/* Loading */}
                {loading && (
                    <div className="flex items-center gap-2 rounded-lg border border-orange-200 bg-orange-50 p-4 text-sm text-orange-700 dark:border-orange-900 dark:bg-orange-950/30 dark:text-orange-400">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-orange-600 border-t-transparent" />
                        Loading password...
                    </div>
                )}

                {/* Detail Sections */}
                {sections.map((section) => {
                    const SectionIcon = section.icon;

                    return (
                        <div
                            key={section.title}
                            className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-card shadow-sm"
                        >
                            <div className="flex items-center gap-3 border-b border-sidebar-border/70 px-5 py-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400">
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
                                {section.fields}
                            </div>
                        </div>
                    );
                })}
            </div>
        </>
    );
}
