import { Button, Icon } from '../../../components/ui/index'

export function StaffTop({ title, role, toggleNav, onRefresh }) {
  return (
    <header className="staff-top">
      <button className="mobile-menu" onClick={toggleNav}>
        <Icon name="menu" />
      </button>
      <div>
        <span className="eyebrow">{role === 'admin' ? 'PUCÀO ADMIN' : 'PUCÀO STAFF'}</span>
        <h1>{title}</h1>
      </div>
      <div className="top-actions">
        <Button variant="outline" onClick={onRefresh} className="btn-sm">
          Refresh
        </Button>
        <button className="icon-btn" aria-label="Notifications">
          <Icon name="bell" />
        </button>
      </div>
    </header>
  )
}
