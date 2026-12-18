export function Pinguino({ className = '', decorativo = false }: { className?: string; decorativo?: boolean }) {
 return <svg viewBox="0 0 80 80" className={className} role={decorativo ? undefined : 'img'} aria-label={decorativo ? undefined : 'Colonia Pingüina'} aria-hidden={decorativo}>
 <ellipse cx="40" cy="42" rx="20" ry="29" fill="var(--penguin-ink)"/>
 <path d="M22 35C12 38 10 51 13 56c6-3 10-9 13-16M58 35c10 3 12 16 9 21-6-3-10-9-13-16" fill="var(--penguin-ink)"/>
 <path d="M28 29c0-10 10-11 12-3 2-8 12-7 12 3 0 8-3 13-3 15 13 23-31 27-18 0 0-2-3-7-3-15" fill="var(--penguin-belly)"/>
 <circle cx="34" cy="29" r="2" fill="var(--penguin-ink)"/><circle cx="46" cy="29" r="2" fill="var(--penguin-ink)"/>
 <path d="m35 35 5 5 5-5Z" fill="var(--penguin-beak)"/><path d="m28 67-5 6h14l-1-7m16 1 5 6H43l1-7" fill="var(--penguin-beak)"/>
 </svg>;
}
