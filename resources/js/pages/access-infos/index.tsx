import { Head, Link, router } from '@inertiajs/react';
import { Search, Eye, Pencil, Trash2, Plus } from 'lucide-react';
import { useState } from 'react';

interface MasterSheet {
    df_id: string;
    brand_name: string;
    website_link: string | null;
}

interface AccessInfo {
    id: number;
    master_sheet: MasterSheet;
}

interface Props {
    accessInfos: {
        data: AccessInfo[];
        links: { url: string | null; label: string; active: boolean }[];
    };
    filters: {
        search: string | null;
    };
    canManage: boolean;
}

export default function Index({ accessInfos, filters, canManage }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

        router.get(
            '/access-info',
            { search },
            { preserveState: true, replace: true }
        );
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this Access Info?')) {
            router.delete(`/access-info/${id}`);
        }
    };

    return (
        <>
            <Head title="Access Info" />

            <div className="space-y-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Access Info</h1>
                        <p className="text-sm text-muted-foreground">
                            Manage website access information.
                        </p>
                    </div>

                    {canManage && (
                        <Link
                            href="/access-info/create"
                            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground"
                        >
                            <Plus size={18} />
                            Add Access Info
                        </Link>
                    )}
                </div>

                <form onSubmit={handleSearch} className="flex gap-2">
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search DF ID, Brand Name or Website URL..."
                        className="w-full rounded-lg border bg-background px-4 py-2"
                    />

                    <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 text-primary-foreground"
                    >
                        <Search size={18} />
                        Search
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            setSearch('');
                            router.get('/access-info', {}, {
                                preserveState: true,
                                replace: true,
                            });
                        }}
                        className="rounded-lg border px-4 hover:bg-muted"
                    >
                        Reset
                    </button>
                </form>

                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted">
                            <tr>
                                <th className="p-4 text-left">DF ID</th>
                                <th className="p-4 text-left">Brand Name</th>
                                <th className="p-4 text-left">Website URL</th>
                                <th className="p-4 text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {accessInfos.data.length > 0 ? (
                                accessInfos.data.map((item) => (
                                    <tr key={item.id} className="border-t">
                                        <td className="p-4">
                                            {item.master_sheet?.df_id}
                                        </td>

                                        <td className="p-4">
                                            {item.master_sheet?.brand_name}
                                        </td>

                                        <td className="p-4">
                                            {item.master_sheet?.website_link ? (
                                                <a
                                                    href={item.master_sheet.website_link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-primary hover:underline"
                                                >
                                                    {item.master_sheet.website_link}
                                                </a>
                                            ) : '-'}
                                        </td>

                                        <td className="p-4">
                                            <div className="flex justify-center gap-3">
                                                <Link href={`/access-info/${item.id}`}>
                                                    <Eye size={18} />
                                                </Link>

                                                {canManage && (
                                                    <>
                                                        <Link href={`/access-info/${item.id}/edit`}>
                                                            <Pencil size={18} />
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() => handleDelete(item.id)}
                                                            className="text-destructive"
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="p-8 text-center text-muted-foreground"
                                    >
                                        No Access Info found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-wrap justify-center gap-2">
                    {accessInfos.links.map((link, index) => (
                        <button
                            key={index}
                            disabled={!link.url}
                            onClick={() => link.url && router.visit(link.url)}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className={`rounded border px-3 py-2 text-sm ${link.active
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-background'
                                }`}
                        />
                    ))}
                </div>
            </div>
        </>
    );
}