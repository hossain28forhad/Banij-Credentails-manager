import { Head, Link, router } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import {
    ArrowLeft,
    Building2,
    CalendarDays,
    Globe,
    LockKeyhole,
    Mail,
    Save,
    ShieldCheck,
    User,
} from 'lucide-react';

interface MasterSheet {
    id: number;
    df_id: string;
    brand_name: string;
    website_link: string | null;
}

interface AccessInfo {
    id: number;
    master_sheet_id: number;
    domain_url: string | null;
    domain_email: string | null;
    hosting_email: string | null;
    banij_login_url: string | null;
    email: string | null;
    master_sheet: MasterSheet;
}

interface Props {
    accessInfo: AccessInfo;
    masterSheets: MasterSheet[];
}

export default function Edit({ accessInfo, masterSheets }: Props) {
    const [data, setData] = useState({
        master_sheet_id: String(accessInfo.master_sheet_id),
        domain_url: accessInfo.domain_url ?? '',
        domain_email: accessInfo.domain_email ?? '',
        domain_password: '',
        hosting_email: accessInfo.hosting_email ?? '',
        hosting_password: '',
        banij_login_url: accessInfo.banij_login_url ?? '',
        email: accessInfo.email ?? '',
        password: '',
    });

    const [processing, setProcessing] = useState(false);

    const updateField = (field: string, value: string) => {
        setData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setProcessing(true);

        router.put(`/access-info/${accessInfo.id}`, data, {
            onFinish: () => setProcessing(false),
        });
    };

    const inputClass =
        'h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition-colors focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20';

    const fields = [
        { name: 'domain_url', label: 'Domain URL', type: 'url', icon: Globe },
        { name: 'domain_email', label: 'Domain Email', type: 'email', icon: Mail },
        { name: 'domain_password', label: 'New Domain Password', type: 'password', icon: LockKeyhole },
        { name: 'hosting_email', label: 'Hosting Email', type: 'email', icon: Mail },
        { name: 'hosting_password', label: 'New Hosting Password', type: 'password', icon: LockKeyhole },
        { name: 'banij_login_url', label: 'Banij Login URL', type: 'url', icon: Globe },
        { name: 'email', label: 'Login Email', type: 'email', icon: Mail },
        { name: 'password', label: 'New Login Password', type: 'password', icon: LockKeyhole },
    ];

    const selectedMaster = masterSheets.find(
        (item) => String(item.id) === data.master_sheet_id
    );

    return (
        <>
            <Head title="Edit Access Info" />

            <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 p-4">
                {/* Header */}
                <div>
                    <Link
                        href={`/access-info/${accessInfo.id}`}
                        className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-orange-600"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Access Info
                    </Link>

                    <div className="mb-2 flex items-center gap-2 text-sm font-medium text-orange-600">
                        <ShieldCheck className="h-4 w-4" />
                        Website Management
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight">
                        Edit Access Info
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Update domain, hosting and website login information.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Master Sheet */}
                    <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-card shadow-sm">
                        <div className="flex items-center gap-3 border-b border-sidebar-border/70 px-5 py-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400">
                                <Building2 className="h-5 w-5" />
                            </div>

                            <div>
                                <h2 className="font-semibold">
                                    Master Sheet Information
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Select the client from Master Sheet.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4 p-5">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">
                                    Select Master Sheet
                                </label>

                                <select
                                    required
                                    value={data.master_sheet_id}
                                    onChange={(e) =>
                                        updateField('master_sheet_id', e.target.value)
                                    }
                                    className={inputClass}
                                >
                                    {masterSheets.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.df_id} - {item.brand_name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {selectedMaster && (
                                <div className="rounded-lg border border-orange-200 bg-orange-50/70 p-4 dark:border-orange-900/60 dark:bg-orange-950/20">
                                    <div className="mb-3 flex items-center gap-2 font-semibold text-orange-700 dark:text-orange-400">
                                        <Building2 className="h-4 w-4" />
                                        Selected Client Information
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                        <div>
                                            <p className="text-xs text-muted-foreground">
                                                DF ID
                                            </p>
                                            <p className="mt-1 text-sm font-semibold">
                                                {selectedMaster.df_id}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-muted-foreground">
                                                Brand Name
                                            </p>
                                            <p className="mt-1 text-sm font-semibold">
                                                {selectedMaster.brand_name}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-muted-foreground">
                                                Website URL
                                            </p>
                                            <p className="mt-1 break-all text-sm font-semibold">
                                                {selectedMaster.website_link || '-'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Access Fields */}
                    <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-card shadow-sm">
                        <div className="flex items-center gap-3 border-b border-sidebar-border/70 px-5 py-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400">
                                <LockKeyhole className="h-5 w-5" />
                            </div>

                            <div>
                                <h2 className="font-semibold">
                                    Access Credentials
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Update domain, hosting and login credentials.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 p-5 sm:grid-cols-2">
                            {fields.map((field) => {
                                const FieldIcon = field.icon;

                                return (
                                    <div key={field.name} className="space-y-2">
                                        <label className="flex items-center gap-2 text-sm font-medium">
                                            <FieldIcon className="h-4 w-4 text-orange-600" />
                                            {field.label}
                                        </label>

                                        <input
                                            type={field.type}
                                            value={data[field.name as keyof typeof data]}
                                            onChange={(e) =>
                                                updateField(field.name, e.target.value)
                                            }
                                            className={inputClass}
                                            placeholder={
                                                field.name.includes('password')
                                                    ? 'Leave blank to keep current password'
                                                    : field.label
                                            }
                                        />
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mx-5 mb-5 flex items-start gap-3 rounded-lg border border-orange-200 bg-orange-50/70 p-4 dark:border-orange-900/60 dark:bg-orange-950/20">
                            <LockKeyhole className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                            <div>
                                <p className="text-sm font-semibold text-orange-700 dark:text-orange-400">
                                    Password Security
                                </p>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Password fields blank রাখলে existing password পরিবর্তন হবে না। নতুন password দিতে চাইলে সংশ্লিষ্ট field পূরণ করো।
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                        <Link
                            href={`/access-info/${accessInfo.id}`}
                            className="inline-flex items-center justify-center gap-2 rounded-lg border border-input bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <Save className="h-4 w-4" />
                            {processing ? 'Updating...' : 'Update Access Info'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
