export function BurgerPressIcon({ size = 24, color = 'currentColor', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Handle grip */}
      <rect x="7" y="2" width="14" height="3.2" rx="1.6" fill={color} />
      {/* Vertical shaft */}
      <rect x="12.2" y="4.5" width="3.6" height="6.8" fill={color} />
      {/* Press plate */}
      <rect x="3" y="10.8" width="22" height="3.8" rx="1.9" fill={color} />
      {/* Smashed patty / griddle base line */}
      <rect x="1.5" y="18.2" width="25" height="3" rx="1.5" fill={color} />
    </svg>
  );
}

export function LeafIcon({ size = 14, color = 'currentColor', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M13.6 2.4C9.1 2.4 4.9 4.5 3.4 8.6C2.9 9.9 2.9 11.3 3.3 12.6C4.7 13 6.1 13 7.4 12.5C11.5 11 13.6 6.8 13.6 2.4Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 13.5C4.8 11.2 7.2 8.8 10.2 6.4"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StarIcon({ size = 16, color = '#ffc124', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 1.4L12.65 6.78L18.58 7.64L14.29 11.82L15.3 17.72L10 14.94L4.7 17.72L5.71 11.82L1.42 7.64L7.35 6.78L10 1.4Z" />
    </svg>
  );
}

export function FaqBurgerIcon({ size = 20, color = 'currentColor', isOpen = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Top bun */}
      <path
        d="M4.5 9.8C4.5 6.7 7.8 4.8 12 4.8C16.2 4.8 19.5 6.7 19.5 9.8H4.5Z"
        fill={color}
        style={{
          transform: isOpen ? 'translateY(-1.5px)' : 'translateY(0)',
          transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
      {/* Patty */}
      <rect
        x="3.5"
        y="11.4"
        width="17"
        height="2.6"
        rx="1.3"
        fill={color}
        style={{
          transform: isOpen ? 'scaleX(0.92)' : 'scaleX(1)',
          transformOrigin: 'center',
          transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
      {/* Bottom bun */}
      <path
        d="M4.5 15.6H19.5V16.8C19.5 18.1 18.4 19.1 17.1 19.1H6.9C5.6 19.1 4.5 18.1 4.5 16.8V15.6Z"
        fill={color}
        style={{
          transform: isOpen ? 'translateY(1.5px)' : 'translateY(0)',
          transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
    </svg>
  );
}

export function ChevronIcon({ direction = 'right', size = 18, color = 'currentColor' }) {
  const rotation = direction === 'left' ? 'rotate(180deg)' : 'none';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: rotation }}
      aria-hidden="true"
    >
      <path
        d="M7.5 4.5L13 10L7.5 15.5"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlusIcon({ size = 22, color = '#ffc124' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 5V19M5 12H19"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function InstagramIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke={color} strokeWidth="1.9" />
      <circle cx="12" cy="12" r="4" stroke={color} strokeWidth="1.9" />
      <circle cx="17.2" cy="6.8" r="1.1" fill={color} />
    </svg>
  );
}

export function TikTokIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.5 4V14.2C14.5 16.3 12.8 18 10.7 18C8.6 18 6.9 16.3 6.9 14.2C6.9 12.1 8.6 10.4 10.7 10.4C11.1 10.4 11.5 10.5 11.9 10.6"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M14.5 4C15.1 6.2 16.8 7.8 19 8.2"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FacebookIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.5 8H16.8V4.5H14.1C11.4 4.5 10 6.1 10 8.7V11H7.5V14.4H10V20.5H13.6V14.4H16.3L16.8 11H13.6V9C13.6 8.3 13.9 8 14.5 8Z"
        fill={color}
      />
    </svg>
  );
}
