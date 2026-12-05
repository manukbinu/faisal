import type { IconDefinition } from '@fortawesome/fontawesome-common-types'
import { faLinkedin, faWhatsapp, faWordpress } from '@fortawesome/free-brands-svg-icons'
import { faCalendar } from '@fortawesome/free-regular-svg-icons'
import {
  faArrowDown,
  faArrowLeft,
  faArrowRight,
  faArrowsLeftRight,
  faAward,
  faBriefcase,
  faBuilding,
  faBullhorn,
  faCar,
  faCertificate,
  faCheck,
  faChevronRight,
  faCircleCheck,
  faCode,
  faCompass,
  faCubes,
  faDatabase,
  faDesktop,
  faDiagramProject,
  faDownload,
  faEnvelope,
  faGlobe,
  faGraduationCap,
  faLanguage,
  faLaptopCode,
  faLayerGroup,
  faListCheck,
  faLocationDot,
  faMobileScreen,
  faPaperPlane,
  faPenRuler,
  faPhone,
  faPlug,
  faRocket,
  faSchool,
  faStar,
  faTerminal,
  faTrophy,
  faUsers,
  faXmark,
} from '@fortawesome/free-solid-svg-icons'
import {
  siAngular,
  siBootstrap,
  siCss,
  siGit,
  siHtml5,
  siJavascript,
  siJquery,
  siMysql,
  siPhp,
  siSass,
  siWordpress,
} from 'simple-icons'
import type { BrandLogo, IconName } from '../data/profile.ts'
import { cx } from '../lib/cx.ts'

/*
 * Icons are Font Awesome drawings (as in the reference design), but imported
 * one by one and drawn as inline SVG, so the page loads no icon font and no
 * third-party stylesheet. To use a new icon, import it and add a name here and
 * to IconName in data/profile.ts.
 */
const ICONS: Record<IconName, IconDefinition> = {
  'arrow-down': faArrowDown,
  'arrow-left': faArrowLeft,
  'arrow-right': faArrowRight,
  'arrows-left-right': faArrowsLeftRight,
  award: faAward,
  briefcase: faBriefcase,
  building: faBuilding,
  bullhorn: faBullhorn,
  calendar: faCalendar,
  car: faCar,
  certificate: faCertificate,
  check: faCheck,
  'chevron-right': faChevronRight,
  'circle-check': faCircleCheck,
  code: faCode,
  compass: faCompass,
  cubes: faCubes,
  database: faDatabase,
  desktop: faDesktop,
  diagram: faDiagramProject,
  download: faDownload,
  envelope: faEnvelope,
  globe: faGlobe,
  graduation: faGraduationCap,
  language: faLanguage,
  'laptop-code': faLaptopCode,
  layers: faLayerGroup,
  linkedin: faLinkedin,
  'list-check': faListCheck,
  location: faLocationDot,
  mobile: faMobileScreen,
  'paper-plane': faPaperPlane,
  'pen-ruler': faPenRuler,
  phone: faPhone,
  plug: faPlug,
  rocket: faRocket,
  school: faSchool,
  star: faStar,
  terminal: faTerminal,
  trophy: faTrophy,
  users: faUsers,
  whatsapp: faWhatsapp,
  wordpress: faWordpress,
  xmark: faXmark,
}

const LOGOS: Record<BrandLogo, { path: string; hex: string }> = {
  angular: siAngular,
  bootstrap: siBootstrap,
  css: siCss,
  git: siGit,
  html5: siHtml5,
  javascript: siJavascript,
  jquery: siJquery,
  mysql: siMysql,
  php: siPhp,
  sass: siSass,
  wordpress: siWordpress,
}

/** A brand colour too dark to see on the dark cards is swapped for a light one. */
function visibleOnDark(hex: string): string {
  const [red, green, blue] = [0, 2, 4].map((start) => parseInt(hex.slice(start, start + 2), 16))
  const brightness = (red * 299 + green * 587 + blue * 114) / 1000
  return brightness < 60 ? '#e2e8f0' : `#${hex}`
}

/**
 * A decorative icon. It is wrapped in <i class="fa">, so the stylesheet's rules
 * for "i" inside buttons, badges and cards set its colour, size and spacing.
 */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  const [width, height, , , path] = ICONS[name].icon
  const paths = Array.isArray(path) ? path : [path]

  return (
    <i className={cx('fa', className)} aria-hidden="true">
      <svg viewBox={`0 0 ${width} ${height}`} focusable="false">
        {paths.map((d) => (
          <path key={d.slice(0, 24)} d={d} />
        ))}
      </svg>
    </i>
  )
}

/** A brand logo in its own colour, for the skill cards. */
export function Logo({ name, title }: { name: BrandLogo; title: string }) {
  const logo = LOGOS[name]

  return (
    <svg className="brand-logo" viewBox="0 0 24 24" role="img" aria-label={title}>
      <path d={logo.path} fill={visibleOnDark(logo.hex)} />
    </svg>
  )
}
