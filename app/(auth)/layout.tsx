import Link from "next/link";
import Image from "next/image";
import {auth} from "@/lib/better-auth/auth";
import {headers} from "next/headers";
import {redirect} from "next/navigation";

const Layout = async ({ children }: { children : React.ReactNode }) => {
    const session = await auth.api.getSession({ headers: await headers() })

    if(session?.user) redirect('/')

    return (
        <main className="auth-layout">
            <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            </div>
            <section className="auth-left-section scrollbar-hide-default relative z-10">
                <Link href="/" className="auth-logo">
                    <Image src="/assets/icons/logo.svg" alt="Signalist logo" width={140} height={32} className='h-8 w-auto' />
                </Link>

                <div className="pb-6 lg:pb-8 flex-1 animate-fade-up">{children}</div>
            </section>

            <section className="auth-right-section">
                <div className="z-10 relative lg:mt-4 lg:mb-16 animate-fade-up" style={{ animationDelay: "200ms" }}>
                    <p className="text-sm font-medium text-accent-400 tracking-wide uppercase">Why Signalist</p>
                    <h2 className="auth-blockquote mt-2">Live markets, clear signals, one dashboard.</h2>
                    <ul className="mt-4 space-y-3 text-sm text-gray-400">
                        <li className="flex gap-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gain" />Market overview and stock heatmap in real time</li>
                        <li className="flex gap-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent-400" />Company profiles, financials and technical analysis</li>
                        <li className="flex gap-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-green-500" />Market news and daily summaries in your inbox</li>
                    </ul>
                </div>
            </section>
        </main>
    )
}
export default Layout
