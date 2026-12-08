import React from 'react';

interface PlatformIconProps {
  id: string;
  className?: string;
}

export const PlatformIcon: React.FC<PlatformIconProps> = ({id, className = 'w-6 h-6'}) => {
  switch (id) {
    case 'spotify':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7.4 9.6c3.2-.9 6.7-.6 9.4.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M8.2 12.6c2.6-.7 5.5-.4 7.7.7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M9.1 15.4c2-.5 4.1-.3 5.8.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'apple-podcasts':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="9.5" r="2.1" fill="currentColor" />
          <path d="M7.8 13.5a5.5 5.5 0 1 1 8.4 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M5.1 15.8a8.8 8.8 0 1 1 13.8 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M12 13v7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'amazon-music':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7.5 11.5V9a4.5 4.5 0 0 1 9 0v2.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <rect x="6" y="10.5" width="2.4" height="4" rx="1.1" fill="currentColor" />
          <rect x="15.6" y="10.5" width="2.4" height="4" rx="1.1" fill="currentColor" />
          <path d="M6.2 17c3.6 2.3 8 2.3 11.6 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M16.2 16.4l1.9.5-.4 1.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'amazon-com':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4.2" y="5" width="15.6" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9.5 11.5V9.8a2.5 2.5 0 0 1 5 0v1.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M7.8 14.2c2.7 1.8 5.7 1.8 8.4 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M14.8 13.6l1.7.5-.3 1.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'youtube-music':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2.2 2" />
          <path d="M10.2 9l5.2 3-5.2 3V9z" fill="currentColor" />
        </svg>
      );

    case 'player-fm':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9.5 8.5v7l5.8-3.5-5.8-3.5z" fill="currentColor" />
          <path d="M16.8 8.5v7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'iheartradio':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 19s-6.3-4-6.3-8.6A3.6 3.6 0 0 1 12 8.1a3.6 3.6 0 0 1 6.3 2.3C18.3 15 12 19 12 19z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="11.5" r="1.4" fill="currentColor" />
          <path d="M9.3 11.5a2.7 2.7 0 0 1 .7-1.8M14.7 11.5a2.7 2.7 0 0 0-.7-1.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'audacy':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M6.5 18L12 5.5 17.5 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 14h7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M4.2 12a8 8 0 0 1 1.5-4.7M19.8 12a8 8 0 0 0-1.5-4.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'deezer':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 16.5h2.5M4.5 13.5h2.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M9 16.5h2.5M9 13.5h2.5M9 10.5h2.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M13.5 16.5H16M13.5 13.5H16M13.5 10.5H16M13.5 7.5H16" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M18 16.5h2.5M18 13.5h2.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case 'gaana':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M16.5 8.2A6.5 6.5 0 1 0 18.2 13h-5.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="11.5" cy="13" r="1.5" fill="currentColor" />
        </svg>
      );

    case 'boomplay':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3.8l7 4v8.4l-7 4-7-4V7.8l7-4z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M10.2 9.2l5 2.8-5 2.8V9.2z" fill="currentColor" />
        </svg>
      );

    case 'yandex-music':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12.5 14V6.8l4.2 1.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="10.2" cy="14.5" r="2.3" fill="currentColor" />
        </svg>
      );

    case 'litres':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 6.5h5.7a2.2 2.2 0 0 1 1.8.9 2.2 2.2 0 0 1 1.8-.9h5.7v11.2h-5.7a2.2 2.2 0 0 0-1.8.8 2.2 2.2 0 0 0-1.8-.8H4.5V6.5z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12 7.4v10.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15.2 6.5v4.5l1.3-1 1.3 1V6.5" fill="currentColor" />
        </svg>
      );

    case 'zvuk':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 13.5v-3M8 16V8M12 18.5v-13M16 16V8M19.5 13.5v-3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case 'mybook':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="4.5" width="14" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8.5 15V9l3.5 3.8L15.5 9v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'mave':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 17V7l4.5 5.5L13.5 7v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M17.2 9.5v5M20 7.5v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'podcast-addict':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="9.5" y="4.5" width="5" height="9" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.8 11.2a5.2 5.2 0 0 0 10.4 0M12 16.5v3M9.2 19.5h5.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
        </svg>
      );

    case 'castbox':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="3.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8.5 13.5v-3M12 15.5v-7M15.5 13.5v-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'fyyd':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="7" cy="17" r="1.6" fill="currentColor" />
          <path d="M6 11.5a6.5 6.5 0 0 1 6.5 6.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M6 6.5A11.5 11.5 0 0 1 17.5 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'themelo':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="9" cy="16.5" r="2.3" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16.5" cy="14.5" r="2.3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M11.3 16.5V7.2l7.5-1.7v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="9" y="4.5" width="6" height="10" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.5 11.5a5.5 5.5 0 0 0 11 0M12 17v3.5M9 20.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
};
