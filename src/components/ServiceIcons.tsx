type IconProps = {
  className?: string;
};

export function DrainIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="24" cy="24" r="6" stroke="currentColor" strokeWidth="2.4" />
      <path d="M24 8v6M24 34v6M8 24h6M34 24h6M13 13l4 4M31 31l4 4M35 13l-4 4M17 31l-4 4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function LeakIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 8c8 10 12 16 12 22a12 12 0 1 1-24 0c0-6 4-12 12-22Z" stroke="currentColor" strokeWidth="2.4" />
      <path d="M20 30c1.4 2.4 3.2 3.6 5.4 3.6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function IrrigationIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M10 34h28" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M24 34V18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 18h16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M14 14c2 3 4 4 6 4M34 14c-2 3-4 4-6 4M24 10v4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M12 38h24" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function WaterHeaterIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="14" y="8" width="20" height="32" rx="8" stroke="currentColor" strokeWidth="2.4" />
      <path d="M20 16h8M20 22h8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="24" cy="32" r="3.2" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

export function SewerIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M8 18h20a8 8 0 0 1 8 8v8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M8 26h16a4 4 0 0 1 4 4v8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="36" cy="36" r="4" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

export function EmergencyIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 8 40 38H8L24 8Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M24 20v8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="24" cy="33" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7.2 3.8h2.3c.5 0 .9.3 1 .8l.8 3.1c.1.4 0 .9-.4 1.2L9.4 10.4a12.4 12.4 0 0 0 4.2 4.2l1.5-1.5c.3-.3.8-.5 1.2-.4l3.1.8c.5.1.8.5.8 1v2.3c0 .6-.5 1.1-1.1 1.1C10.6 18 6 13.4 6 4.9c0-.6.5-1.1 1.2-1.1Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4.5 10.5 8 14l7.5-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
