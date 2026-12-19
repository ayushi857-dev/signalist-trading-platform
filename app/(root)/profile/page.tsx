import {headers} from "next/headers";
import {redirect} from "next/navigation";
import {auth} from "@/lib/better-auth/auth";
import {getWatchlistSymbolsByEmail} from "@/lib/actions/watchlist.actions";
import AnimatedNumber from "@/components/AnimatedNumber";
import {initialsOf} from "@/lib/utils";

// Shows only the signed-in user's own data, read from their session.
const Profile = async () => {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) redirect('/sign-in');

    const { user } = session;
    const watchlistCount = (await getWatchlistSymbolsByEmail(user.email)).length;
    const username = user.email.split('@')[0];
    const memberSince = new Date(user.createdAt).toLocaleDateString('en-US', {
        month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
    });

    const rows = [
        { label: 'Full name', value: user.name },
        { label: 'Username', value: username },
        { label: 'Email', value: user.email },
        { label: 'User ID', value: user.id },
        { label: 'Member since', value: memberSince },
        { label: 'Account status', value: 'Active' },
    ];

    return (
        <div className="w-full max-w-4xl mx-auto space-y-6">
            <div className="animate-fade-up">
                <p className="text-sm font-medium text-accent-400 tracking-wide uppercase">Profile</p>
                <h1 className="text-3xl font-bold text-gray-100 mt-1">Your account</h1>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="glass rounded-2xl p-6 flex flex-col items-center text-center animate-scale-in">
                    <div className="h-24 w-24 rounded-full bg-gradient-to-br from-accent-400 via-accent-600 to-green-600 p-[3px] shadow-lg shadow-accent-600/30">
                        <div className="h-full w-full rounded-full bg-gray-800 flex items-center justify-center text-3xl font-bold text-white">
                            {initialsOf(user.name)}
                        </div>
                    </div>
                    <h2 className="mt-4 text-xl font-semibold text-gray-100">{user.name}</h2>
                    <p className="text-sm text-gray-500">@{username}</p>
                    <div className="mt-5 w-full grid grid-cols-1 gap-3">
                        <div className="rounded-lg bg-gray-700/60 py-3">
                            <p className="text-2xl font-semibold text-accent-400"><AnimatedNumber value={watchlistCount} /></p>
                            <p className="text-xs text-gray-500">Watchlist stocks</p>
                        </div>
                    </div>
                </div>

                <div className="glass rounded-2xl p-6 md:col-span-2 animate-fade-up" style={{ animationDelay: "120ms" }}>
                    <h3 className="text-lg font-semibold text-gray-100 mb-4">Account details</h3>
                    <dl className="divide-y divide-gray-600">
                        {rows.map((row) => (
                            <div key={row.label} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3">
                                <dt className="text-sm text-gray-500">{row.label}</dt>
                                <dd className="text-sm font-medium text-gray-200 break-all">{row.value}</dd>
                            </div>
                        ))}
                    </dl>
                    <p className="mt-6 text-xs text-gray-500">
                        Profile editing and password change are not part of this version yet.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Profile;
