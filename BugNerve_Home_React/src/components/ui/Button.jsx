import RollingLabel from './RollingLabel'
import { Link } from 'react-router-dom'

export default function Button({ children, href = '#', variant = 'primary', icon = true, className = '', onClick }) {
  const classes = `btn btn--${variant} ${className}`.trim()
  const content = <RollingLabel icon={icon}>{children}</RollingLabel>

  if (href.startsWith('/') && !href.startsWith('//')) {
    return <Link to={href} className={classes} onClick={onClick}>{content}</Link>
  }

  return <a href={href} className={classes} onClick={onClick}>{content}</a>
}
