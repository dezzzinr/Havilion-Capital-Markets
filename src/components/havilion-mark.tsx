export default function HavilionMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M12 14C12 11.8 13.8 10 16 10H48C50.2 10 52 11.8 52 14V38.4C52 41.1 50.7 43.6 48.5 45.3L32 58L15.5 45.3C13.3 43.6 12 41.1 12 38.4V14Z"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M23 21V41M41 21V41M23 31H41"
        stroke="#FCA326"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
