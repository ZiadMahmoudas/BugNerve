import { FiArrowUpRight } from 'react-icons/fi'

// Two visual tracks, one accessible label. The second track is decorative.
export default function RollingLabel({ children, icon = true, Icon = FiArrowUpRight }) {
  return <span className="bn-roll">
    <span className="bn-roll__track"><span>{children}</span>{icon && <Icon aria-hidden="true"/>}</span>
    <span className="bn-roll__track bn-roll__track--next" aria-hidden="true"><span>{children}</span>{icon && <Icon/>}</span>
  </span>
}
