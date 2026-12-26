import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login } from '@/routes';
import {
    ArrowRight,
    CheckCircle2,
    Database,
    Fingerprint,
    KeyRound,
    LockKeyhole,
    ShieldCheck,
} from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage().props;

    const features = [
        {
            icon: LockKeyhole,
            title: 'Secure Storage',
            description:
                'Keep important client credentials protected in one secure place.',
        },
        {
            icon: KeyRound,
            title: 'Easy Access',
            description:
                'Manage website login details and access information effortlessly.',
        },
        {
            icon: Fingerprint,
            title: 'Access Control',
            description:
                'Role-based permissions help keep your information under control.',
        },
        {
            icon: Database,
            title: 'Centralized Management',
            description:
                'Organize client information, registration and payment records.',
        },
    ];

    return (
        <>
            <Head title="Banij Client Credentials" />

            <div className="min-h-screen overflow-hidden bg-[#fffaf6] text-slate-900">
                {/* Navbar */}
                <header className="relative z-10 border-b border-orange-100 bg-white/90">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
                        <Link href="/" className="flex items-center">
                            <img
                                src="/images/logo.webp"
                                alt="Banij"
                                className="h-11 w-auto max-w-[150px] object-contain"
                            />
                        </Link>

                        {auth.user ? (
                            <Link
                                href={dashboard()}
                                className="inline-flex items-center gap-2 rounded-xl bg-[#f36b0a] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:bg-[#dc5c00]"
                            >
                                Dashboard
                                <ArrowRight size={16} />
                            </Link>
                        ) : (
                            <Link
                                href={login()}
                                className="inline-flex items-center gap-2 rounded-xl bg-[#f36b0a] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-[#dc5c00]"
                            >
                                Log in
                                <ArrowRight size={16} />
                            </Link>
                        )}
                    </div>
                </header>

                {/* Hero */}
                <main>
                    <section className="relative">
                        <div className="absolute -right-40 -top-32 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl" />
                        <div className="absolute -left-40 top-40 h-80 w-80 rounded-full bg-amber-100/70 blur-3xl" />

                        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
                            <div>
                                <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-medium text-[#e65f08] shadow-sm">
                                    <ShieldCheck size={17} />
                                    Secure Client Management
                                </div>

                                <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                                    All Your Client
                                    <span className="block text-[#f36b0a]">
                                        Credentials
                                    </span>
                                    In One Place.
                                </h1>

                                <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                                    Manage client information, website
                                    credentials, registration and payment
                                    records through one organized and secure
                                    platform.
                                </p>

                                <div className="mt-9 flex flex-wrap items-center gap-4">
                                    {auth.user ? (
                                        <Link
                                            href={dashboard()}
                                            className="inline-flex items-center gap-3 rounded-xl bg-[#f36b0a] px-7 py-4 font-semibold text-white shadow-xl shadow-orange-200 transition hover:-translate-y-1 hover:bg-[#dc5c00]"
                                        >
                                            Go to Dashboard
                                            <ArrowRight size={18} />
                                        </Link>
                                    ) : (
                                        <Link
                                            href={login()}
                                            className="inline-flex items-center gap-3 rounded-xl bg-[#f36b0a] px-7 py-4 font-semibold text-white shadow-xl shadow-orange-200 transition hover:-translate-y-1 hover:bg-[#dc5c00]"
                                        >
                                            Access Your Account
                                            <ArrowRight size={18} />
                                        </Link>
                                    )}

                                    <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                                        <CheckCircle2
                                            size={18}
                                            className="text-green-600"
                                        />
                                        Secure & Organized
                                    </div>
                                </div>
                            </div>

                            {/* Visual */}
                            <div className="relative mx-auto w-full max-w-lg">
                                <div className="absolute inset-5 rounded-[2rem] bg-orange-300/30 blur-2xl" />

                                <div className="relative rounded-[2rem] border border-orange-100 bg-white p-7 shadow-2xl shadow-orange-100/70 sm:p-10">
                                    <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                                        <div>
                                            <p className="text-sm font-medium text-slate-500">
                                                Welcome to
                                            </p>
                                            <h2 className="mt-1 text-xl font-bold text-slate-900">
                                                Banij Client Credentials
                                            </h2>
                                        </div>

                                        <div className="rounded-2xl bg-orange-50 p-3 text-[#f36b0a]">
                                            <ShieldCheck size={30} />
                                        </div>
                                    </div>

                                    <div className="mt-7 space-y-4">
                                        <div className="flex items-center gap-4 rounded-2xl bg-orange-50/80 p-4">
                                            <div className="rounded-xl bg-white p-3 text-[#f36b0a] shadow-sm">
                                                <LockKeyhole size={23} />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-slate-800">
                                                    Protected Credentials
                                                </p>
                                                <p className="mt-1 text-sm text-slate-500">
                                                    Secure access information
                                                </p>
                                            </div>
                                            <CheckCircle2
                                                className="ml-auto text-green-600"
                                                size={21}
                                            />
                                        </div>

                                        <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4">
                                            <div className="rounded-xl bg-white p-3 text-orange-500 shadow-sm">
                                                <Database size={23} />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-slate-800">
                                                    Client Information
                                                </p>
                                                <p className="mt-1 text-sm text-slate-500">
                                                    Organized records
                                                </p>
                                            </div>
                                            <CheckCircle2
                                                className="ml-auto text-green-600"
                                                size={21}
                                            />
                                        </div>

                                        <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4">
                                            <div className="rounded-xl bg-white p-3 text-orange-500 shadow-sm">
                                                <Fingerprint size={23} />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-slate-800">
                                                    Role-Based Access
                                                </p>
                                                <p className="mt-1 text-sm text-slate-500">
                                                    Controlled permissions
                                                </p>
                                            </div>
                                            <CheckCircle2
                                                className="ml-auto text-green-600"
                                                size={21}
                                            />
                                        </div>
                                    </div>

                                    <div className="mt-7 rounded-2xl bg-[#f36b0a] p-5 text-white">
                                        <div className="flex items-center gap-3">
                                            <ShieldCheck size={25} />
                                            <div>
                                                <p className="font-bold">
                                                    Your Information Matters
                                                </p>
                                                <p className="mt-1 text-sm text-orange-100">
                                                    One platform. Better
                                                    management.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-orange-100 bg-white p-4 shadow-xl sm:block">
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-xl bg-green-50 p-2 text-green-600">
                                            <CheckCircle2 size={22} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-800">
                                                System Organized
                                            </p>
                                            <p className="text-xs text-slate-500">
                                                Ready to manage
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Features */}
                    <section className="border-t border-orange-100 bg-white py-20">
                        <div className="mx-auto max-w-7xl px-6 lg:px-8">
                            <div className="mx-auto mb-14 max-w-2xl text-center">
                                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f36b0a]">
                                    What We Offer
                                </p>
                                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                                    Everything You Need to Manage
                                </h2>
                                <p className="mt-4 leading-7 text-slate-500">
                                    A centralized workspace designed to make
                                    client credential management easier and
                                    more organized.
                                </p>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                                {features.map((feature) => {
                                    const Icon = feature.icon;

                                    return (
                                        <div
                                            key={feature.title}
                                            className="group rounded-2xl border border-slate-100 bg-[#fffaf6] p-7 transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/60"
                                        >
                                            <div className="mb-5 inline-flex rounded-2xl bg-orange-100 p-3.5 text-[#f36b0a] transition group-hover:bg-[#f36b0a] group-hover:text-white">
                                                <Icon size={25} />
                                            </div>

                                            <h3 className="text-lg font-bold text-slate-900">
                                                {feature.title}
                                            </h3>

                                            <p className="mt-3 text-sm leading-7 text-slate-500">
                                                {feature.description}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="border-t border-orange-100 bg-[#fffaf6]">
                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-7 text-center sm:flex-row sm:text-left lg:px-8">
                        <div className="flex items-center gap-3">
                            <img
                                src="/images/logo.webp"
                                alt="Banij"
                                className="h-8 w-auto object-contain"
                            />
                            <span className="text-sm font-semibold text-slate-700">
                                Banij Client Credentials
                            </span>
                        </div>

                        <p className="text-sm text-slate-500">
                            © {new Date().getFullYear()} Banij. All rights
                            reserved.
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
