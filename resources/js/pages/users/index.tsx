
import { Head, useForm, router } from '@inertiajs/react';
import { FormEvent } from 'react';
import { Users as UsersIcon, UserPlus, ShieldCheck, Trash2, Mail, CalendarDays } from 'lucide-react';

interface ManagedUser {
    id: number;
    name: string;
    email: string;
    created_at: string;
    roles: {
        id: number;
        name: string;
    }[];
}

interface UsersProps {
    users?: ManagedUser[];
    canManage: boolean;
}

export default function Users({ users, canManage }: UsersProps) {
    const managedUsers = Array.isArray(users) ? users : [];

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        role: 'Developer',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();

        post('/users', {
            onSuccess: () => reset(),
        });
    };

    const deleteUser = (user: ManagedUser) => {
        if (confirm(`Are you sure you want to delete ${user.name}?`)) {
            router.delete(`/users/${user.id}`);
        }
    };

    return (
        <>
            <Head title="User Management" />

            <div className="flex flex-1 flex-col gap-6 overflow-x-auto p-4">

                {/* Header */}
                <div className="rounded-2xl bg-gradient-to-r from-orange-600 to-amber-500 p-6 text-white shadow-lg shadow-orange-200/50 dark:shadow-none">
                    <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-white/20 p-3">
                            <UsersIcon className="h-8 w-8" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">
                                User Management
                            </h1>
                            <p className="mt-1 text-sm text-orange-50">
                                Manage Developer and Executive accounts.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Summary */}
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-orange-100 bg-white p-5 shadow-sm dark:border-orange-900/40 dark:bg-card">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Total Accounts
                                </p>
                                <h2 className="mt-2 text-3xl font-bold">
                                    {managedUsers.length}
                                </h2>
                            </div>
                            <div className="rounded-xl bg-orange-100 p-3 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
                                <UsersIcon className="h-6 w-6" />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-orange-100 bg-white p-5 shadow-sm dark:border-orange-900/40 dark:bg-card">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Account Management
                                </p>
                                <h2 className="mt-2 text-lg font-bold">
                                    {canManage ? 'Full Access' : 'View Only'}
                                </h2>
                            </div>
                            <div className="rounded-xl bg-orange-100 p-3 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
                                <ShieldCheck className="h-6 w-6" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Create Account */}
                {canManage && (
                    <div className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm dark:border-orange-900/40 dark:bg-card">
                        <div className="flex items-center gap-3 border-b border-orange-100 bg-orange-50/70 px-6 py-4 dark:border-orange-900/40 dark:bg-orange-950/20">
                            <div className="rounded-lg bg-orange-100 p-2 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
                                <UserPlus className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="font-semibold">Create New Account</h2>
                                <p className="text-xs text-muted-foreground">
                                    Add a Developer or Executive account.
                                </p>
                            </div>
                        </div>

                        <form onSubmit={submit} className="grid gap-5 p-6 md:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                                    placeholder="Enter full name"
                                />
                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                                    placeholder="Enter email address"
                                />
                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                                    placeholder="Enter password"
                                />
                                {errors.password && (
                                    <p className="mt-1 text-sm text-red-500">{errors.password}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Account Role
                                </label>
                                <select
                                    value={data.role}
                                    onChange={(e) => setData('role', e.target.value)}
                                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                                >
                                    <option value="Developer">Developer</option>
                                    <option value="Executive">Executive</option>
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-200 transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50 dark:shadow-none"
                                >
                                    <UserPlus className="h-4 w-4" />
                                    {processing ? 'Creating...' : 'Create Account'}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Accounts Table */}
                <div className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm dark:border-orange-900/40 dark:bg-card">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-orange-100 px-6 py-5 dark:border-orange-900/40">
                        <div>
                            <h2 className="text-lg font-bold">Managed Accounts</h2>
                            <p className="mt-1 text-xs text-muted-foreground">
                                View and manage system users.
                            </p>
                        </div>

                        <span className="rounded-full bg-orange-100 px-4 py-1.5 text-sm font-semibold text-orange-700 dark:bg-orange-950 dark:text-orange-400">
                            {managedUsers.length} Accounts
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-orange-50/70 text-slate-600 dark:bg-orange-950/20 dark:text-slate-300">
                                <tr>
                                    <th className="px-6 py-4 font-semibold">User</th>
                                    <th className="px-6 py-4 font-semibold">Email</th>
                                    <th className="px-6 py-4 font-semibold">Role</th>
                                    <th className="px-6 py-4 font-semibold">Created</th>
                                    {canManage && (
                                        <th className="px-6 py-4 text-right font-semibold">Action</th>
                                    )}
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-border">
                                {managedUsers.map((user) => (
                                    <tr
                                        key={user.id}
                                        className="transition hover:bg-orange-50/40 dark:hover:bg-orange-950/10"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700 dark:bg-orange-950 dark:text-orange-400">
                                                    {user.name.charAt(0).toUpperCase()}
                                                </div>
                                                <span className="font-semibold">{user.name}</span>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-muted-foreground">
                                            <span className="inline-flex items-center gap-2">
                                                <Mail className="h-4 w-4 text-orange-500" />
                                                {user.email}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex flex-wrap gap-1">
                                                {(user.roles ?? []).map((role) => (
                                                    <span
                                                        key={role.id}
                                                        className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700 dark:bg-orange-950 dark:text-orange-400"
                                                    >
                                                        {role.name}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-muted-foreground">
                                            <span className="inline-flex items-center gap-2">
                                                <CalendarDays className="h-4 w-4" />
                                                {new Date(user.created_at).toLocaleDateString()}
                                            </span>
                                        </td>

                                        {canManage && (
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() => deleteUser(user)}
                                                    className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-900/50 dark:hover:bg-red-950/30"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                    Delete
                                                </button>
                                            </td>
                                        )}
                                    </tr>
                                ))}

                                {managedUsers.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={canManage ? 5 : 4}
                                            className="px-6 py-16 text-center"
                                        >
                                            <UsersIcon className="mx-auto mb-3 h-10 w-10 text-orange-300" />
                                            <p className="font-semibold">No accounts found</p>
                                            <p className="mt-1 text-sm text-muted-foreground">
                                                No managed accounts are available right now.
                                            </p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}

Users.layout = {
    breadcrumbs: [
        {
            title: 'User Management',
            href: '/users',
        },
    ],
};
