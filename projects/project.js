// Shared behaviour for project pages.
// Hero videos autoplay and loop, so each one gets a pause button (WCAG 2.2.2),
// and people who ask their system for reduced motion get a still poster
// until they choose to play it.
document.addEventListener('DOMContentLoaded', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('.project-hero-video').forEach(video => {
        // Wrap the video so the button sits on the video itself, whatever
        // padding or extra height its container has.
        const holder = document.createElement('div');
        holder.className = 'has-video-toggle';
        video.parentNode.insertBefore(holder, video);
        holder.appendChild(video);

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'video-toggle';
        holder.appendChild(button);

        // Page scripts retry play() on load, scroll and click; a pause the
        // visitor asked for has to survive those retries.
        let held = reduceMotion;

        function sync() {
            const playing = !video.paused && !held;
            button.classList.toggle('is-paused', !playing);
            button.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
            button.textContent = playing ? 'Pause' : 'Play';
        }

        video.addEventListener('play', () => {
            if (held) video.pause();
            sync();
        });
        video.addEventListener('pause', sync);

        button.addEventListener('click', (e) => {
            e.stopPropagation();
            held = !held;
            if (held) {
                video.pause();
            } else {
                video.play().catch(() => {});
            }
            sync();
        });

        if (held) {
            video.removeAttribute('autoplay');
            video.pause();
        }
        sync();
    });
});
