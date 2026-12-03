import { Icon } from './Icon'

export function Logo({ light = false }) {
  return (
    <div className={`logo ${light ? 'logo-light' : ''}`}>
      <img className="logo-image" src="/favicon.png" alt="PUCAO" />
    </div>
  )
}