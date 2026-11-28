import { useEffect, useState } from 'react';

// Anonymous total-visit counter (abacus.jasoncameron.dev, no account needed).
// Counts one visit per browser session; stores no personal data.
const COUNTER_URL = 'https://abacus.jasoncameron.dev';
const NAMESPACE = 'islammohamedamin-hathorlead';
const KEY = 'visits';

export const VisitCounter = () => {
    const [count, setCount] = useState<number | null>(null);

    useEffect(() => {
        const counted = sessionStorage.getItem('hathor-visit-counted') === '1';
        fetch(`${COUNTER_URL}/${counted ? 'get' : 'hit'}/${NAMESPACE}/${KEY}`)
            .then((r) => (r.ok ? r.json() : null))
            .then((d) => {
                if (d && typeof d.value === 'number') {
                    sessionStorage.setItem('hathor-visit-counted', '1');
                    setCount(d.value);
                }
            })
            .catch(() => undefined);
    }, []);

    if (count === null) return null;
    return (
        <p className="text-center text-sm text-muted-foreground py-4" dir="ltr">
            Visits: {count.toLocaleString()}
        </p>
    );
};
