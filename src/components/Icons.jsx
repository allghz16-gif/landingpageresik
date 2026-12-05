export function Icon({ children, className = "", size = 22, strokeWidth = 1.6 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function ArrowIcon({ className = "", size = 18 }) {
  return <Icon className={className} size={size}><path d="M4.5 12h14m-5.5-5.5 5.5 5.5-5.5 5.5" /></Icon>;
}

export function DownloadIcon({ className = "", size = 18 }) {
  return <Icon className={className} size={size}><path d="M12 3.5v11m0 0 4-4m-4 4-4-4M5 17v3h14v-3" /></Icon>;
}

export function HomeIcon({ className = "", size = 22 }) {
  return <Icon className={className} size={size}><path d="m3.5 10 8.5-6.5 8.5 6.5M5.5 9v11h13V9M9.5 20v-6h5v6" /></Icon>;
}

export function LeafIcon({ className = "", size = 22 }) {
  return (
    <Icon className={className} size={size}>
      <path d="M20.5 3.5C12 3 5.2 6.7 5.2 13a5.8 5.8 0 0 0 5.9 5.8c6.4 0 10.1-6.8 9.4-15.3Z" />
      <path d="M3.5 21c3-5.6 6.8-9.2 12.3-12.5" />
    </Icon>
  );
}

export function BottleIcon({ className = "", size = 22 }) {
  return (
    <Icon className={className} size={size}>
      <path d="M9 3h6v3l1.5 2v11.2a1.8 1.8 0 0 1-1.8 1.8H9.3a1.8 1.8 0 0 1-1.8-1.8V8l1.5-2V3Z" />
      <path d="M9 6h6M8 12.2c2.6.7 5.1.7 8 0" />
    </Icon>
  );
}

export function BagIcon({ className = "", size = 22 }) {
  return (
    <Icon className={className} size={size}>
      <path d="M5 8.5h14l1.2 12H3.8L5 8.5Z" />
      <path d="M8.5 9V6a3.5 3.5 0 0 1 7 0v3M8 13c1.4 1 2.6 1 4 0s2.6-1 4 0" />
    </Icon>
  );
}

export function WalletIcon({ className = "", size = 22 }) {
  return (
    <Icon className={className} size={size}>
      <path d="M4 6.5h14a2 2 0 0 1 2 2v11H5a2 2 0 0 1-2-2v-12a2 2 0 0 1 2-2h12" />
      <path d="M15 12h5m-4.5 0v.1" />
    </Icon>
  );
}

export function ReceiptIcon({ className = "", size = 22 }) {
  return (
    <Icon className={className} size={size}>
      <path d="M6 3.5 8 5l2-1.5L12 5l2-1.5L16 5l2-1.5v17l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21V3.5Z" />
      <path d="M9 9h6m-6 4h6m-6 4h3" />
    </Icon>
  );
}

export function PinIcon({ className = "", size = 22 }) {
  return (
    <Icon className={className} size={size}>
      <path d="M19 10.2c0 5.1-7 11-7 11s-7-5.9-7-11a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.3" />
    </Icon>
  );
}

export function MenuIcon({ className = "", size = 22, open = false }) {
  return (
    <Icon className={className} size={size}>
      {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </Icon>
  );
}
