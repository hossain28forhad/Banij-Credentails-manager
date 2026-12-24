
import { Head, Link, router } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import { ArrowLeft } from 'lucide-react';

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
        'w-full rounded-lg border bg-background px-3 py-2';

    const fields = [
        { name: 'domain_url', label: 'Domain URL', type: 'url' },
        { name: 'domain_email', label: 'Domain Email', type: 'email' },
        { name: 'domain_password', label: 'New Domain Password', type: 'password' },
        { name: 'hosting_email', label: 'Hosting Email', type: 'email' },
        { name: 'hosting_password', label: 'New Hosting Password', type: 'password' },
        { name: 'banij_login_url', label: 'Banij Login URL', type: 'url' },
        { name: 'email', label: 'Login Email', type: 'email' },
        { name: 'password', label: 'New Login Password', type: 'password' },
    ];

    const selectedMaster = masterSheets.find(
        (item) => String(item.id) === data.master_sheet_id
    );

    return (
        <>
            <Head title="Edit Access Info" />

            <div className="mx-auto max-w-4xl space-y-6 p-6">
                <div>
                    <Link
                        href={`/access-info/${accessInfo.id}`}
                        className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground"
                    >
                        <ArrowLeft size={16} />
                        Back to Access Info
                    </Link>

                    <h1 className="text-2xl font-bold">Edit Access Info</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 rounded-xl border p-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Select Master Sheet</label>

                        <select
                            required
                            value={data.master_sheet_id}
                            onChange={(e) => updateField('master_sheet_id', e.target.value)}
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
                        <div className="rounded-lg bg-muted p-4 text-sm">
                            <p><strong>DF ID:</strong> {selectedMaster.df_id}</p>
                            <p><strong>Brand Name:</strong> {selectedMaster.brand_name}</p>
                            <p><strong>Website URL:</strong> {selectedMaster.website_link || '-'}</p>
                        </div>
                    )}

                    {fields.map((field) => (
                        <div key={field.name} className="space-y-2">
                            <label className="text-sm font-medium">{field.label}</label>
                            <input
                                type={field.type}
                                value={data[field.name as keyof typeof data]}
                                onChange={(e) => updateField(field.name, e.target.value)}
                                className={inputClass}
                                placeholder={
                                    field.name.includes('password')
                                        ? 'Leave blank to keep current password'
                                        : field.label
                                }
                            />
                        </div>
                    ))}

                    <div className="flex justify-end gap-3">
                        <Link href={`/access-info/${accessInfo.id}`} className="rounded-lg border px-4 py-2">
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-primary px-5 py-2 text-primary-foreground"
                        >
                            {processing ? 'Updating...' : 'Update Access Info'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
