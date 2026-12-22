export function Arrow({ className = 'arrow', ...props }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3 8h10M9.2 4.2 13 8l-3.8 3.8" />
    </svg>
  );
}

export function ArrowUpRight({ className = 'arrow', ...props }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

export function Download({ className, ...props }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M8 2.5v7.5M4.8 7.2 8 10.4l3.2-3.2M2.8 12.8h10.4" />
    </svg>
  );
}

export function Up({ className, ...props }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M8 13V3M4 6.8 8 2.8l4 4" />
    </svg>
  );
}

export function Copy({ className, ...props }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="5.2" y="5.2" width="8" height="8" rx="2" />
      <path d="M10.8 5.2V4.4a1.6 1.6 0 0 0-1.6-1.6H4.4a1.6 1.6 0 0 0-1.6 1.6v4.8a1.6 1.6 0 0 0 1.6 1.6h.8" />
    </svg>
  );
}

export function CodeIcon({ className, ...props }) {
  return (
    <svg className={className} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m6 5-4 4 4 4M12 5l4 4-4 4M10.2 3.4 7.8 14.6" />
    </svg>
  );
}

export function ServerIcon({ className, ...props }) {
  return (
    <svg className={className} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="2.6" y="3" width="12.8" height="5" rx="1.6" />
      <rect x="2.6" y="10" width="12.8" height="5" rx="1.6" />
      <path d="M5.4 5.5h.01M5.4 12.5h.01" />
    </svg>
  );
}

export function DatabaseIcon({ className, ...props }) {
  return (
    <svg className={className} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <ellipse cx="9" cy="4.6" rx="5.6" ry="2.1" />
      <path d="M3.4 4.6v4.4c0 1.2 2.5 2.1 5.6 2.1s5.6-.9 5.6-2.1V4.6M3.4 9v4.4c0 1.2 2.5 2.1 5.6 2.1s5.6-.9 5.6-2.1V9" />
    </svg>
  );
}

export function SparkIcon({ className, ...props }) {
  return (
    <svg className={className} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M9 1.8 10.7 7 15.8 8.7 10.7 10.4 9 15.6 7.3 10.4 2.2 8.7 7.3 7 9 1.8Z" />
    </svg>
  );
}

export function PenIcon({ className, ...props }) {
  return (
    <svg className={className} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M2.6 15.4 3.4 11.4 12 2.8a1.9 1.9 0 0 1 2.7 2.7l-8.6 8.6-3.5.8Z" />
      <path d="m10.8 4 2.7 2.7" />
    </svg>
  );
}

export function MailIcon({ className, ...props }) {
  return (
    <svg className={className} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="2.2" y="4" width="13.6" height="10" rx="2.2" />
      <path d="m2.8 5.4 6.2 4.6 6.2-4.6" />
    </svg>
  );
}

export function PinIcon({ className, ...props }) {
  return (
    <svg className={className} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M9 16s5.2-4.4 5.2-8.4A5.2 5.2 0 0 0 3.8 7.6C3.8 11.6 9 16 9 16Z" />
      <circle cx="9" cy="7.6" r="1.9" />
    </svg>
  );
}

export function ClockIcon({ className, ...props }) {
  return (
    <svg className={className} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="9" cy="9" r="6.4" />
      <path d="M9 5.4V9l2.4 1.6" />
    </svg>
  );
}

export function CalendarIcon({ className, ...props }) {
  return (
    <svg className={className} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="2.8" y="3.6" width="12.4" height="11.6" rx="2.2" />
      <path d="M2.8 7.4h12.4M6.2 2v3.2M11.8 2v3.2" />
    </svg>
  );
}

export function PhoneIcon({ className, ...props }) {
  return (
    <svg className={className} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M6.2 2.8 7.6 5.4 6.3 6.9a10.4 10.4 0 0 0 4.8 4.8l1.5-1.3 2.6 1.4-.6 2.6c-.2.8-1 1.3-1.8 1.1A13.6 13.6 0 0 1 3.4 5.2c-.2-.8.3-1.6 1.1-1.8l1.7-.6Z" />
    </svg>
  );
}

export function ChatIcon({ className, ...props }) {
  return (
    <svg className={className} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M9 2.6c-3.7 0-6.6 2.5-6.6 5.7 0 1.8 1 3.4 2.6 4.4L4.4 15l2.6-1.2c.6.2 1.3.3 2 .3 3.7 0 6.6-2.5 6.6-5.8S12.7 2.6 9 2.6Z" />
      <path d="M6.4 8.4h.1M9 8.4h.1M11.6 8.4h.1" />
    </svg>
  );
}

// icon maps live in ./iconMaps.js to keep this file component-only
