import { Form, Head, setLayoutProps } from '@inertiajs/react';
import { REGEXP_ONLY_DIGITS } from 'input-otp';
import { useMemo, useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from '@/components/ui/input-otp';
import { OTP_MAX_LENGTH } from '@/hooks/use-two-factor-auth';
import { store } from '@/routes/two-factor/login';

export default function TwoFactorChallenge() {
    const [showRecoveryInput, setShowRecoveryInput] = useState<boolean>(false);
    const [code, setCode] = useState<string>('');

    const authConfigContent = useMemo(() => {
        if (showRecoveryInput) {
            return {
                title: 'Recovery code',
                description:
                    'Enter one of your saved recovery codes to securely access your account.',
                toggleText: 'Use an authentication code instead',
            };
        }

        return {
            title: 'Two-factor verification',
            description:
                'Open your authenticator app and enter the 6-digit verification code.',
            toggleText: 'Use a recovery code instead',
        };
    }, [showRecoveryInput]);

    setLayoutProps({
        title: '',
        description: '',
    });

    const toggleRecoveryMode = (clearErrors: () => void): void => {
        setShowRecoveryInput(!showRecoveryInput);
        clearErrors();
        setCode('');
    };

    return (
        <>
            <Head title="Two-factor verification" />

            <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-xl shadow-orange-100/50 sm:p-8">
                <div className="mb-7 flex flex-col items-center text-center">
                    <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                        {showRecoveryInput ? (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="size-8"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M12 3 4.5 6v5.5c0 4.5 3.2 7.5 7.5 9.5 4.3-2 7.5-5 7.5-9.5V6L12 3Z" />
                                <path d="m9 12 2 2 4-4" />
                            </svg>
                        ) : (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="size-8"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect x="5" y="3" width="14" height="18" rx="2" />
                                <path d="M9 7h6M9 11h6M9 15h2" />
                            </svg>
                        )}
                    </div>

                    <h1 className="text-xl font-bold tracking-tight text-slate-900">
                        {authConfigContent.title}
                    </h1>

                    <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                        {authConfigContent.description}
                    </p>
                </div>

                <Form
                    {...store.form()}
                    className="space-y-5"
                    resetOnError
                    resetOnSuccess={!showRecoveryInput}
                >
                    {({ errors, processing, clearErrors }) => (
                        <>
                            {showRecoveryInput ? (
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">
                                        Recovery code
                                    </label>
                                    <Input
                                        name="recovery_code"
                                        type="text"
                                        placeholder="Enter your recovery code"
                                        autoFocus
                                        required
                                        className="h-12 border-slate-200 focus-visible:border-orange-500 focus-visible:ring-orange-500/20"
                                    />
                                    <InputError message={errors.recovery_code} />
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <label className="block text-center text-sm font-medium text-slate-700">
                                        Verification code
                                    </label>

                                    <div className="flex justify-center">
                                        <InputOTP
                                            name="code"
                                            maxLength={OTP_MAX_LENGTH}
                                            value={code}
                                            onChange={setCode}
                                            disabled={processing}
                                            pattern={REGEXP_ONLY_DIGITS}
                                            autoFocus
                                        >
                                            <InputOTPGroup>
                                                {Array.from(
                                                    { length: OTP_MAX_LENGTH },
                                                    (_, index) => (
                                                        <InputOTPSlot
                                                            key={index}
                                                            index={index}
                                                            className="size-11 border-slate-200 text-lg font-semibold focus-within:border-orange-500 focus-within:ring-orange-500/20"
                                                        />
                                                    ),
                                                )}
                                            </InputOTPGroup>
                                        </InputOTP>
                                    </div>

                                    <InputError message={errors.code} />
                                </div>
                            )}

                            <Button
                                type="submit"
                                className="h-12 w-full bg-orange-600 text-base font-semibold text-white shadow-md shadow-orange-200 transition-all hover:bg-orange-700"
                                disabled={processing}
                            >
                                {processing ? 'Verifying...' : 'Verify & Continue'}
                            </Button>

                            <div className="border-t border-slate-100 pt-4 text-center">
                                <p className="text-sm text-slate-500">
                                    {showRecoveryInput
                                        ? 'Have your authenticator app?'
                                        : "Can't access your authenticator app?"}
                                </p>

                                <button
                                    type="button"
                                    className="mt-2 text-sm font-semibold text-orange-600 transition-colors hover:text-orange-700"
                                    onClick={() =>
                                        toggleRecoveryMode(clearErrors)
                                    }
                                >
                                    {authConfigContent.toggleText}
                                </button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </>
    );
}
