'use client';

const LABELS = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];
const BAR_COLORS = ['bg-rose-500', 'bg-rose-500', 'bg-green-300', 'bg-accent-400', 'bg-gain'];

export const getPasswordScore = (pw: string) => {
    const checks = [
        pw.length >= 8,
        /[a-z]/.test(pw) && /[A-Z]/.test(pw),
        /\d/.test(pw),
        /[^A-Za-z0-9]/.test(pw),
    ];
    return checks.filter(Boolean).length;
};

const PasswordStrength = ({ password }: { password: string }) => {
    if (!password) return null;

    const score = getPasswordScore(password);

    return (
        <div className="space-y-2 animate-fade-in">
            <div className="flex gap-1.5">
                {[0, 1, 2, 3].map((i) => (
                    <span
                        key={i}
                        className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i < score ? BAR_COLORS[score] : 'bg-gray-600'}`}
                    />
                ))}
            </div>
            <p className="text-xs text-gray-500">
                Password strength: <span className="text-gray-300 font-medium">{LABELS[score]}</span>
                <span className="ml-1">(8+ characters, upper and lower case, a number, a symbol)</span>
            </p>
        </div>
    );
};

export default PasswordStrength;
