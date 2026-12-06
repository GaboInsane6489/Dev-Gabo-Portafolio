interface TechLogoProps {
  name: string;
  className?: string;
}

export function TechLogo({ name, className = "h-6 w-6" }: TechLogoProps) {
  switch (name) {
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.75" />
          <path d="M8.5 16V8.5L16.5 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8.5V13.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case "React 19":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M7.5 11H12M9.75 11V17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M17 11.8C16.5 11.2 15.8 11 15.1 11C14 11 13.4 11.6 13.4 12.4C13.4 13.3 14.1 13.6 15.2 13.9C16.3 14.2 17 14.6 17 15.6C17 16.5 16.2 17.1 15 17.1C14.1 17.1 13.4 16.8 12.9 16.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7 10.5C7.8 7.5 9.6 6 12.5 6C16.5 6 17 9 19 9.5C20.2 9.8 21.2 9.3 22 8.5C21.2 11.5 19.4 13 16.5 13C12.5 13 12 10 10 9.5C8.8 9.2 7.8 9.7 7 10.5Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
          <path d="M2 16.5C2.8 13.5 4.6 12 7.5 12C11.5 12 12 15 14 15.5C15.2 15.8 16.2 15.3 17 14.5C16.2 17.5 14.4 19 11.5 19C7.5 19 7 16 5 15.5C3.8 15.2 2.8 15.7 2 16.5Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M9.5 14.5V9.5L14.5 14.5V9.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M5 6.5V12C5 13.66 8.13 15 12 15C15.87 15 19 13.66 19 12V6.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M5 12V17.5C5 19.16 8.13 20.5 12 20.5C15.87 20.5 19 19.16 19 17.5V12" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "Hasura":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 3V9.5M12 14.5V21M4 7.5L9.8 10.8M14.2 13.2L20 16.5M20 7.5L14.2 10.8M9.8 13.2L4 16.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case "FastAPI":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M13.2 6.5L8.2 13H12L10.8 17.5L15.8 11H12L13.2 6.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "Python":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.5C8.5 3.5 8.5 5.5 8.5 7.5V9.5H15.5V11H6.5C4.5 11 3.5 12.5 3.5 15C3.5 17.5 4.5 19 6.5 19H8.5V16.5C8.5 14.8 9.8 13.5 11.5 13.5H15C16.4 13.5 17.5 12.4 17.5 11V7.5C17.5 5 16 3.5 12 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M15.5 19.5C17.5 19.5 19.5 18.5 19.5 15.5V13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="10.5" cy="6.5" r="0.9" fill="currentColor" />
        </svg>
      );
    case "n8n":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="5.5" cy="12" r="2.3" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="12" cy="6.5" r="2.3" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="18.5" cy="12" r="2.3" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="12" cy="17.5" r="2.3" stroke="currentColor" strokeWidth="1.65" />
          <path d="M7.5 10.6L10.1 8.1M13.9 8.1L16.5 10.6M7.5 13.4L10.1 15.9M13.9 15.9L16.5 13.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "Docker":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M3 13.5H19.5C20.5 13.5 21 12.5 21.5 11.5C20.5 11 19.5 11.2 19 11.5C18.5 10 17.5 9.5 16.5 9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M3.5 13.5C3.5 17 6.5 19.5 11 19.5C15.8 19.5 19.2 17 20 13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="6" y="9.5" width="2.8" height="2.6" stroke="currentColor" strokeWidth="1.4" />
          <rect x="9.8" y="9.5" width="2.8" height="2.6" stroke="currentColor" strokeWidth="1.4" />
          <rect x="13.6" y="9.5" width="2.8" height="2.6" stroke="currentColor" strokeWidth="1.4" />
          <rect x="9.8" y="6" width="2.8" height="2.6" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="7" cy="6.5" r="2.2" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="7" cy="17.5" r="2.2" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="17" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.65" />
          <path d="M7 8.7V15.3M9.2 6.8C12.8 7.3 14.5 9.1 15.2 10.6" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );
  }
}
