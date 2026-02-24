export const HourCraftLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22Z" />
      <path d="M6 8L6 16" />
      <path d="M18 8L18 16" />
      <path d="M6 12L18 12" />
    </svg>
  );

export const BossAvatar = (props: React.SVGProps<SVGSVGElement>) => (
    <svg 
        {...props}
        viewBox="0 0 128 128" 
        xmlns="http://www.w3.org/2000/svg"
    >
        <g fill="currentColor">
            <path d="M101.8 112.5c-2-32.9-20.9-53-47.6-53-26.7 0-45.6 20.1-47.6 53h95.2z" />
            <circle cx="54.2" cy="35.5" r="23.5" />
        </g>
    </svg>
);
  