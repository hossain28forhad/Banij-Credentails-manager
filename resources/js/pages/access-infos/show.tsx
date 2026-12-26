import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Pencil, Eye, EyeOff, Download } from 'lucide-react';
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

    const detail = (label: string, value: string | null) => (
        <div className="space-y-1">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="break-all font-medium">{value || '-'}</p>
        </div>
    );

    const passwordField = (label: string, field: keyof Passwords) => (
        <div className="space-y-1">
            <p className="text-sm text-muted-foreground">{label}</p>

            <div className="flex items-center gap-3">
                <p className="break-all font-medium">
                    {visible[field]
                        ? passwords?.[field] || '-'
                        : '••••••••••••'}
                </p>

                <button
                    type="button"
                    onClick={() => toggleVisibility(field)}
                    disabled={loading}
                    className="text-muted-foreground hover:text-foreground disabled:opacity-50"
                    title={visible[field] ? 'Hide password' : 'Show password'}
                >
                    {visible[field] ? (
                        <EyeOff size={18} />
                    ) : (
                        <Eye size={18} />
                    )}
                </button>
            </div>
        </div>
    );

    return (
        <>
            <Head title="View Access Info" />

            <div className="mx-auto max-w-5xl space-y-6 p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <Link
                            href="/access-info"
                            className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground"
                        >
                            <ArrowLeft size={16} />
                            Back to Access Info
                        </Link>

                        <h1 className="text-2xl font-bold">
                            Access Info Details
                        </h1>
                    </div>

                    <div className="flex items-center gap-2">
                        {canManage && (
                            <Link
                                href={`/access-info/${accessInfo.id}/edit`}
                                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground"
                            >
                                <Pencil size={16} />
                                Edit
                            </Link>
                        )}

                        <a
                            href={`/access-info/${accessInfo.id}/pdf`}
                            className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
                        >
                            <Download size={16} />
                            Download PDF
                        </a>
                    </div>
                </div>

                {error && (
                    <div className="rounded-lg border border-destructive p-3 text-sm text-destructive">
                        {error}
                    </div>
                )}

                {loading && (
                    <p className="text-sm text-muted-foreground">
                        Loading password...
                    </p>
                )}

                <div className="rounded-xl border p-6">
                    <h2 className="mb-5 text-lg font-semibold">
                        Master Sheet Information
                    </h2>

                    <div className="grid gap-5 md:grid-cols-3">
                        {detail('DF ID', accessInfo.master_sheet?.df_id)}
                        {detail('Brand Name', accessInfo.master_sheet?.brand_name)}
                        {detail('Website URL', accessInfo.master_sheet?.website_link)}
                    </div>
                </div>

                <div className="rounded-xl border p-6">
                    <h2 className="mb-5 text-lg font-semibold">
                        Domain Information
                    </h2>

                    <div className="grid gap-5 md:grid-cols-2">
                        {detail('Domain URL', accessInfo.domain_url)}
                        {detail('Domain Email', accessInfo.domain_email)}
                        {passwordField('Domain Password', 'domain_password')}
                    </div>
                </div>

                <div className="rounded-xl border p-6">
                    <h2 className="mb-5 text-lg font-semibold">
                        Hosting Information
                    </h2>

                    <div className="grid gap-5 md:grid-cols-2">
                        {detail('Hosting Email', accessInfo.hosting_email)}
                        {passwordField('Hosting Password', 'hosting_password')}
                    </div>
                </div>

                <div className="rounded-xl border p-6">
                    <h2 className="mb-5 text-lg font-semibold">
                        Website Login Information
                    </h2>

                    <div className="grid gap-5 md:grid-cols-2">
                        {detail('Website URL', accessInfo.website_url)}
                        {detail('Banij Login URL', accessInfo.banij_login_url)}
                        {detail('Banij Login Email', accessInfo.email)}
                        {passwordField('Banij Login Password', 'password')}
                    </div>
                </div>
            </div>
        </>
    );
}
