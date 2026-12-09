<!-- The site's mark: a smiling atom. It draws in the rail's colours, so it
     follows the theme; static/favicon.svg is the same drawing on its own tile. -->
<svg class="logo" viewBox="2 2 28 28" aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-width="1.6" opacity="0.9">
        <ellipse cx="16" cy="16" rx="12.5" ry="4.6" />
        <ellipse cx="16" cy="16" rx="12.5" ry="4.6" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="12.5" ry="4.6" transform="rotate(120 16 16)" />
    </g>
    <circle cx="16" cy="16" r="6.6" fill="currentColor" />
    <circle class="face" cx="13.7" cy="15.2" r="1.05" />
    <circle class="face" cx="18.3" cy="15.2" r="1.05" />
    <path
        d="M14.3 17.6q1.7 1.5 3.4 0"
        fill="none"
        stroke="var(--accent)"
        stroke-width="1.1"
        stroke-linecap="round"
    />
    <circle cx="12.2" cy="17.4" r="0.95" fill="#ff8fab" opacity="0.85" />
    <circle cx="19.8" cy="17.4" r="0.95" fill="#ff8fab" opacity="0.85" />
    <circle cx="22.25" cy="26.8" r="2" fill="#ffd166" />
</svg>

<style>
    .logo {
        width: 2.1rem;
        height: 2.1rem;
    }

    .face {
        fill: var(--accent);
    }
</style>
