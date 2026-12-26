
import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import PasskeyVerify from '@/components/passkey-verify';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    return (
        <>
            <Head title="Login | Banij Client Credentials" />

            {/* <PasskeyVerify /> */}

            <div className="w-full">
                <div className="mb-8 flex flex-col items-center text-center">
                    <img
                        src="/images/logo.webp"
                        alt="Banij Logo"
                        className="mb-5 h-14 w-auto max-w-[190px] object-contain"
                    />

                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Welcome Back
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Sign in to Banij Client Credentials
                    </p>
                </div>

                {status && (
                    <div className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-center text-sm font-medium text-green-700">
                        {status}
                    </div>
                )}

                <Form
                    {...store.form()}
                    resetOnSuccess={['password']}
                    className="flex flex-col gap-6"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-5">
                                <div className="grid gap-2">
                                    <Label
                                        htmlFor="email"
                                        className="font-semibold text-slate-700"
                                    >
                                        Email Address
                                    </Label>

                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="email"
                                        placeholder="email@example.com"
                                        className="h-12 rounded-xl text-black border-slate-200 bg-white focus-visible:border-[#f36b0a] focus-visible:ring-[#f36b0a]/20"
                                    />

                                    <InputError message={errors.email} />
                                </div>

                                <div className="grid gap-2">
                                    <div className="flex items-center justify-between">
                                        <Label
                                            htmlFor="password"
                                            className="font-semibold text-slate-700"
                                        >
                                            Password
                                        </Label>

                                        {canResetPassword && (
                                            <TextLink
                                                href={request()}
                                                className="text-sm font-semibold text-[#e9650b] hover:text-[#c95300]"
                                                tabIndex={5}
                                            >
                                                Forgot password?
                                            </TextLink>
                                        )}
                                    </div>

                                    <PasswordInput
                                        id="password"
                                        name="password"
                                        required
                                        tabIndex={2}
                                        autoComplete="current-password"
                                        placeholder="Enter your password"
                                        className="h-12 rounded-xl text-black border-slate-200 bg-white focus-visible:border-[#f36b0a] focus-visible:ring-[#f36b0a]/20"
                                    />

                                    <InputError message={errors.password} />
                                </div>

                                <div className="flex items-center gap-3">
                                    <Checkbox
                                        id="remember"
                                        name="remember"
                                        tabIndex={3}
                                        className="border-slate-300 data-[state=checked]:border-[#f36b0a] data-[state=checked]:bg-[#f36b0a]"
                                    />

                                    <Label
                                        htmlFor="remember"
                                        className="cursor-pointer text-sm text-slate-600"
                                    >
                                        Remember me
                                    </Label>
                                </div>

                                <Button
                                    type="submit"
                                    className="mt-2 h-12 w-full rounded-xl bg-[#f36b0a] text-base font-semibold text-white shadow-lg shadow-orange-200 transition hover:bg-[#dc5c00] hover:shadow-orange-300"
                                    tabIndex={4}
                                    disabled={processing}
                                    data-test="login-button"
                                >
                                    {processing && <Spinner />}
                                    Sign In
                                </Button>
                            </div>
                        </>
                    )}
                </Form>

                <div className="mt-8 border-t border-slate-100 pt-5 text-center">
                    <p className="text-xs text-slate-400">
                        © {new Date().getFullYear()} Banij. All rights reserved.
                    </p>
                </div>
            </div>
        </>
    );
}

Login.layout = {
    title: 'Banij Client Credentials',
    description: 'Securely access your client credential management system.',
};
