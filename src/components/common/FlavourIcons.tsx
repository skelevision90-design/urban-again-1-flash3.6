import React from 'react';

export const StrawberryIcon: React.FC<{ className?: string }> = ({ className = "w-[1em] h-[1em]" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M12 21C6.5 17 4 12.5 4 8.5A5.5 5.5 0 0 1 12 5.5A5.5 5.5 0 0 1 20 8.5C20 12.5 17.5 17 12 21Z" />
    <path d="M8.5 5.5C9.5 3.5 12 3 12 3C12 3 14.5 3.5 15.5 5.5" />
    <path d="M12 5.5V8.5" />
    <circle cx="9" cy="11" r="0.5" fill="currentColor" />
    <circle cx="15" cy="11" r="0.5" fill="currentColor" />
    <circle cx="12" cy="14" r="0.5" fill="currentColor" />
  </svg>
);

export const MaltIcon: React.FC<{ className?: string }> = ({ className = "w-[1em] h-[1em]" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M12 22V3" />
    <path d="M12 7C9.5 5 7 6 7 6C7 6 8 8.5 12 10" />
    <path d="M12 7C14.5 5 17 6 17 6C17 6 16 8.5 12 10" />
    <path d="M12 12C9.5 10 7 11 7 11C7 11 8 13.5 12 15" />
    <path d="M12 12C14.5 10 17 11 17 11C17 11 16 13.5 12 15" />
    <path d="M12 17C9.5 15 7 16 7 16C7 16 8 18.5 12 20" />
    <path d="M12 17C14.5 15 17 16 17 16C17 16 16 18.5 12 20" />
  </svg>
);

export const CocoaIcon: React.FC<{ className?: string }> = ({ className = "w-[1em] h-[1em]" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M21 3C14 4 6 11 6 18A3 3 0 0 0 9 21C16 21 23 13 21 3Z" />
    <path d="M6 18C4 16.5 3 14 3 12C3 7 7 3 12 3" />
    <path d="M10.5 8.5C12.5 10.5 14.5 13.5 15.5 17.5" />
  </svg>
);

export const VanillaIcon: React.FC<{ className?: string }> = ({ className = "w-[1em] h-[1em]" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M12 6.5C13.5 4.5 16 4.5 16 6.5C16 8.5 12 12 12 12C12 12 8 8.5 8 6.5C8 4.5 10.5 4.5 12 6.5Z" />
    <path d="M12 12C14.5 12.5 16.5 14.5 15.5 16C14.5 17.5 12 14.5 12 12C12 12 9.5 17.5 8.5 16C7.5 14.5 9.5 12.5 12 12Z" />
    <path d="M18 11C19.5 12.5 19 15 17.5 15.5C16 16 13.5 13.5 12 12" />
    <path d="M6 11C4.5 12.5 5 15 6.5 15.5C8 16 10.5 13.5 12 12" />
    <path d="M12 12V21" />
  </svg>
);
