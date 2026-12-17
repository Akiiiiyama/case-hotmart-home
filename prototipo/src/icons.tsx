import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement> & { size?: number }

const base = (size = 20): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
})

// Brasa da ofensiva: chama arredondada com núcleo vazado, próxima do símbolo da Hotmart.
export const Brasa = ({ size = 20, ...p }: P) => (
  <svg width={size} height={size} viewBox="-3.5 -0.5 24 24.3" aria-hidden {...p}>
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M9.53333 0C9.85833 3.25 11.8083 5.2 13.7583 7.36667C15.4917 9.31667 17.1167 11.5917 17.1167 14.7333C17.1167 17.0031 16.215 19.18 14.61 20.785C13.005 22.39 10.8281 23.2917 8.55833 23.2917C6.28852 23.2917 4.11168 22.39 2.50668 20.785C0.901679 19.18 0 17.0031 0 14.7333C0 10.9417 2.16667 8.23333 4.65833 6.28333C4.875 8.23333 5.63333 9.64167 7.04167 10.4C6.39167 6.28333 7.8 2.70833 9.53333 0ZM8.55833 11.2667C7.60 11.2667 6.70 11.64 6.03 12.31C5.36 12.98 4.98 13.89 4.98 14.84C4.98 15.79 5.36 16.70 6.03 17.37C6.70 18.04 7.61 18.42 8.56 18.42C9.51 18.42 10.42 18.04 11.09 17.37C11.76 16.70 12.13 15.79 12.13 14.84C12.13 13.89 11.76 12.98 11.09 12.31C10.42 11.64 9.51 11.27 8.56 11.27Z"
    />
  </svg>
)

export const Bell = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9Z" />
    <path d="M10 19a2 2 0 0 0 4 0" />
  </svg>
)
export const Play = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M7 4.8v14.4a.8.8 0 0 0 1.2.7l11.4-7.2a.8.8 0 0 0 0-1.4L8.2 4.1a.8.8 0 0 0-1.2.7Z" fill="currentColor" />
  </svg>
)
export const Pause = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <rect x="6.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none" />
    <rect x="14" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none" />
  </svg>
)
export const Chevron = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="m9 5 7 7-7 7" />
  </svg>
)
export const ChevronDown = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="m5 9 7 7 7-7" />
  </svg>
)
export const Sparkle = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M12 3.5 13.9 9 19.5 11 13.9 13 12 18.5 10.1 13 4.5 11 10.1 9Z" />
    <path d="M18.5 3.5v3M17 5h3" />
  </svg>
)
export const Download = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" />
  </svg>
)
export const Offline = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 4.2-2.6M19 13a10 10 0 0 0-3-2M2 9.5a15 15 0 0 1 4.5-3M22 9.5A15 15 0 0 0 11 5.1" />
    <circle cx="12" cy="20" r=".6" fill="currentColor" />
  </svg>
)
export const Home = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-6H9v6H5.5A1.5 1.5 0 0 1 4 19Z" />
  </svg>
)
export const Library = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M4.5 4.5h3.7v15H4.5zM9.9 4.5h3.7v15H9.9zM15.3 6l3.4-.9 2.8 13.1-3.4.9Z" />
  </svg>
)
export const Compass = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m15.2 8.8-1.8 4.6-4.6 1.8 1.8-4.6Z" />
  </svg>
)
export const User = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <circle cx="12" cy="8.5" r="3.8" />
    <path d="M4.8 20c1-4 3.8-6 7.2-6s6.2 2 7.2 6" />
  </svg>
)
export const Users = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <circle cx="9" cy="9" r="3.2" />
    <path d="M3.5 19c.8-3.2 3-5 5.5-5s4.7 1.8 5.5 5M15.5 6.3a3.2 3.2 0 0 1 0 5.4M17.5 14.5c1.5.7 2.5 2.3 3 4.5" />
  </svg>
)
export const Check = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
)
export const Clock = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
)
export const Close = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)
export const Bookmark = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M6.5 4.5h11v15.5L12 16.2 6.5 20Z" />
  </svg>
)
export const EyeOff = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M5 5l14 14" />
    <circle cx="12" cy="12" r="8.5" />
  </svg>
)
export const Info = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 11v5.5M12 7.6v.1" />
  </svg>
)
export const Link = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </svg>
)
export const Motion = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M3 12h3M6.5 7.5 8.5 9.5M6.5 16.5l2-2" />
    <circle cx="15" cy="12" r="5.5" />
  </svg>
)
export const Plus = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)
export const Arrow = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M5 12h14m0 0-5-5m5 5-5 5" />
  </svg>
)

export const Avatar = ({ size = 44 }: { size?: number }) => {
  // a silhueta fica recortada dentro do círculo
  const id = `avatar-clip-${size}`
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-hidden>
      <defs>
        <clipPath id={id}>
          <circle cx="22" cy="22" r="21.5" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect width="44" height="44" fill="#1B1B20" />
        <circle cx="22" cy="18" r="7" fill="#6E6E78" />
        <path d="M8 44c1.6-8.4 7.4-13 14-13s12.4 4.6 14 13Z" fill="#6E6E78" />
      </g>
      <circle cx="22" cy="22" r="21.5" fill="none" stroke="#fff" strokeOpacity=".14" />
    </svg>
  )
}
