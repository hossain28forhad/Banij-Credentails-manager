import { Head, useForm, router } from '@inertiajs/react';
import { FormEvent } from 'react';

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
    users: ManagedUser[];
    canManage: boolean;
}

export default function Users({ users, canManage }: UsersProps) {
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

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        User Management
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage Developer and Executive accounts.
                    </p>
                </div>

                {canManage && (
                    <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                        <h2 className="mb-5 text-lg font-semibold">
                            Create New Account
                        </h2>

                        <form onSubmit={submit} className="grid gap-5 md:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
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
                                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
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
                                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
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
                                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                                >
                                    <option value="Developer">Developer</option>
                                    <option value="Executive">Executive</option>
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
                                >
                                    {processing ? 'Creating...' : 'Create Account'}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                <div className="overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <div className="flex items-center justify-between border-b p-5">
                        <h2 className="text-lg font-semibold">
                            Managed Accounts
                        </h2>

                        <span className="rounded-full bg-muted px-3 py-1 text-sm">
                            {users.length} Accounts
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-muted/50">
                                <tr>
                                    <th className="px-5 py-3 font-medium">Name</th>
                                    <th className="px-5 py-3 font-medium">Email</th>
                                    <th className="px-5 py-3 font-medium">Role</th>
                                    <th className="px-5 py-3 font-medium">Created</th>
                                    {canManage && (
                                        <th className="px-5 py-3 text-right font-medium">Action</th>
                                    )}
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-border">
                                {users.map((user) => (
                                    <tr key={user.id} className="hover:bg-muted/30">
                                        <td className="px-5 py-4 font-medium">{user.name}</td>
                                        <td className="px-5 py-4 text-muted-foreground">{user.email}</td>
                                        <td className="px-5 py-4">
                                            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                                                {user.roles.map((role) => role.name).join(', ')}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-muted-foreground">
                                            {new Date(user.created_at).toLocaleDateString()}
                                        </td>

                                        {canManage && (
                                            <td className="px-5 py-4 text-right">
                                                <button
                                                    onClick={() => deleteUser(user)}
                                                    className="rounded-lg border border-red-500/30 px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-500/10"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        )}
                                    </tr>
                                ))}

                                {users.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={canManage ? 5 : 4}
                                            className="px-5 py-10 text-center text-muted-foreground"
                                        >
                                            No accounts found.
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
