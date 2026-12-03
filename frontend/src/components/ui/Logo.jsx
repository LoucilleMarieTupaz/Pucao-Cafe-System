import { Icon } from './Icon'

export function Logo({ light = false }) {
  return (
    <div className={`logo ${light ? 'logo-light' : ''}`}>
      <span className="logo-mark">
        <Icon name="coffee" size={22} />
      </span>
      <span>
        <b>Pucào</b>
      </span>
    </div>
  )
}
