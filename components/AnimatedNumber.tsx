'use client';

import {useEffect, useState} from 'react';

// Counts up from 0 to the real value. Shows the final value straight away when reduced motion is on.
const AnimatedNumber = ({ value, duration = 900 }: { value: number; duration?: number }) => {
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setDisplay(value);
            return;
        }

        const start = performance.now();
        let frame = 0;

        const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplay(Math.round(value * eased));
            if (t < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [value, duration]);

    return <span className="tabular-nums">{display}</span>;
};

export default AnimatedNumber;
