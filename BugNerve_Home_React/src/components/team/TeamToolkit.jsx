import { FiCode, FiServer } from 'react-icons/fi'
import { SiReact, SiAngular, SiTypescript, SiJavascript, SiReactivex, SiHtml5, SiCss, SiWordpress, SiWoocommerce, SiGit, SiGithub, SiDotnet, SiPostgresql } from 'react-icons/si'

const technologies = {
  react: ['React', 'Component-based UI', SiReact, '#32b6d9'],
  angular: ['Angular', 'Web applications', SiAngular, '#e62b5e'],
  typescript: ['TypeScript', 'Typed applications', SiTypescript, '#3178c6'],
  javascript: ['JavaScript', 'Interactive experiences', SiJavascript, '#c59a08'],
  rxjs: ['RxJS', 'Reactive streams', SiReactivex, '#d81b90'],
  html: ['HTML5', 'Semantic markup', SiHtml5, '#e34f26'],
  css: ['CSS3', 'Responsive layouts', SiCss, '#2684ff'],
  wordpress: ['WordPress', 'Content platforms', SiWordpress, '#21759b'],
  woocommerce: ['WooCommerce', 'E-commerce', SiWoocommerce, '#96588a'],
  api: ['REST APIs', 'Service integration', FiServer, '#5288ed'],
  git: ['Git', 'Version control', SiGit, '#f05032'],
  github: ['GitHub', 'Collaboration', SiGithub, 'currentColor'],
  dotnet: ['ASP.NET Core', 'Familiarity', SiDotnet, '#8260dd'],
  aspnet: ['ASP.NET Core', 'Backend API', SiDotnet, '#8260dd'],
  postgresql: ['PostgreSQL', 'Relational database', SiPostgresql, '#427fba'],
}

export default function TeamToolkit({ groups }) {
  return <div className="team-toolkit">{groups.map(group => <div className="team-tool-group" key={group.title}>
    <h3 className="team-tool-heading">{group.title}</h3>
    <div className="team-tool-grid">{group.skills.map(key => {
      const [name, description, Icon, color] = technologies[key] || [key, '', FiCode, 'currentColor']
      return <div className="team-tool" key={key} style={{ '--tool-color': color }}><span className="team-tool-icon"><Icon aria-hidden="true" /></span><div><strong>{name}</strong><small>{description}</small></div></div>
    })}</div>
  </div>)}</div>
}
