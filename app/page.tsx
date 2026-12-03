import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "./config/routes";

const NAV_LINKS = [
    { label: "Login", href: ROUTES.login },
    { label: "Register", href: ROUTES.register },
] as const;

const HIGHLIGHTS = [
    {
        title: "Contact Management",
        description: "Keep customer profiles, company details, and notes neatly in one place.",
    },
    {
        title: "Lead & Deal Tracking",
        description: "Monitor pipeline stages and follow-ups so opportunities don't slip through.",
    },
    {
        title: "Fast & Focused",
        description: "Built with Next.js for responsive navigation, clean views, and quick daily workflows.",
    },
] as const;

const CARD_CLASSES = "rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900";

const PRIMARY_BTN_CLASSES = "rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 transition-colors";

export default function Home() {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            {/* Top Navbar */}
            <nav className="flex items-center justify-between bg-cyan-900 px-6 h-16 text-white shadow-sm border-b border-slate-800">
                <Link
                    href={ROUTES.home}
                    className="flex items-center gap-2.5 hover:opacity-90 transition-opacity"
                >
                    <Image
                        src="/next.svg"
                        alt="Next.js logo"
                        width={84}
                        height={20}
                        className="invert"
                        priority
                    />
                </Link>

                <div className="flex items-center gap-6 text-sm font-medium">
                    {NAV_LINKS.map(({ label, href }) => (
                        <Link
                            key={href}
                            href={href}
                            className="text-slate-300 hover:text-white transition-colors"
                        >
                            {label}
                        </Link>
                    ))}
                </div>
            </nav>

            {/* Main Content: Mini CRM Summary */}
            <main className="flex-1 flex flex-col items-center justify-center px-6 py-16">
                <div className="max-w-3xl w-full text-center space-y-6">
                    <span className="inline-block rounded-full bg-cyan-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                        Project Overview
                    </span>

                    <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Mini CRM
                    </h1>

                    <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
                        A lightweight, intuitive Customer Relationship Management platform built to help
                        small teams organize contacts, track sales leads, and follow up on customer
                        interactions without unnecessary complexity.
                    </p>

                    {/* Key Highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 text-left">
                        {HIGHLIGHTS.map(({ title, description }) => (
                            <article key={title} className={CARD_CLASSES}>
                                <h2 className="font-semibold text-slate-900 dark:text-white">
                                    {title}
                                </h2>
                                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                                    {description}
                                </p>
                            </article>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
                        <Link href={ROUTES.login} className={PRIMARY_BTN_CLASSES}>
                            Get Started
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}