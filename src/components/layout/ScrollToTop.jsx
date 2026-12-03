import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const ScrollToTop = () => {
    const { pathname, hash } = useLocation()

    useEffect(() => {
        if (hash) {
            let frameId;
            let attempts = 0;
            const scrollToTarget = () => {
                const target = document.getElementById(decodeURIComponent(hash.slice(1)));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    return;
                }
                // Contact and other destinations may be lazy-loaded after the route changes.
                if (attempts++ < 120) frameId = requestAnimationFrame(scrollToTarget);
            };
            frameId = requestAnimationFrame(scrollToTarget);
            return () => cancelAnimationFrame(frameId);
        } else {
            window.scrollTo(0, 0)
        }
    }, [pathname, hash])

    return null
}

export default ScrollToTop
