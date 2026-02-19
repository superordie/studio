export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 30h60M20 50h60M20 70h30" />
      <rect x="10" y="10" width="80" height="80" rx="10" strokeWidth="10" />
    </g>
  </svg>
);
