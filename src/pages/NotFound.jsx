import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <section className="flex min-h-[60vh] w-full items-center justify-center bg-brand-light px-5 py-20">
            <div className="text-center">
                <p className="font-display text-7xl font-extrabold text-brand-red sm:text-8xl">404</p>
                <h1 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-brand-dark sm:text-3xl">
                    Page Not Found
                </h1>
                <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-brand-dark/65">
                    The page you are looking for doesn&apos;t exist or has been moved.
                </p>
                <Link
                    to="/"
                    className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand-red px-6 py-3.5 text-base font-bold text-white no-underline transition-all duration-300 hover:bg-[#a5121a]"
                >
                    <ArrowLeft className="h-5 w-5" />
                    Back to Home
                </Link>
            </div>
        </section>
    );
}