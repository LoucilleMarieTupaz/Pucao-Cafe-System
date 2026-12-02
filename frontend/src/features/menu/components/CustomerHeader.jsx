import { Button, Icon, Logo } from '../../../components/ui/index'

export function CustomerHeader({ page, setPage, cartCount, logout, guest, openLogin, user, unreadCount = 0 }) {
  const nav = [
    ['menu', 'Menu'],
    ['cart', 'Cart'],
    ['orders', 'My Orders'],
  ]
  const initials = (user?.fullName || 'PU')
    .split(' ')
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <header className="customer-header">
      <button className="brand-btn" onClick={() => setPage('home')}>
        <Logo />
      </button>
      <nav>
        {nav.map(([id, label]) => (
          <button key={id} className={page === id ? 'active' : ''} onClick={() => setPage(id)}>
            {label}
            {id === 'cart' && cartCount > 0 && <b className="count">{cartCount}</b>}
          </button>
        ))}
      </nav>
      <div className="header-actions">
        {guest ? (
          <>
            <button className="text-link header-login" onClick={openLogin}>
              Log in
            </button>
            <Button onClick={openLogin}>Sign up</Button>
          </>
        ) : (
          <>
            <button aria-label="Notifications" className="icon-btn" onClick={() => setPage('notifications')}>
              <Icon name="bell" />
              {unreadCount > 0 && <i className="dot" />}
            </button>
            <button className="profile-button" onClick={() => setPage('profile')}>
              <span>{initials}</span>
              <span className="profile-name">{user?.fullName?.split(' ')[0] || 'Account'}</span>
            </button>
            <button aria-label="Log out" title="Log out" className="icon-btn" onClick={logout}>
              <Icon name="logout" />
            </button>
          </>
        )}
      </div>
    </header>
  )
}
