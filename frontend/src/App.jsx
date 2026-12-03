import { useCallback, useEffect, useState } from 'react'
import { AuthScreen } from './features/auth'
import { CustomerApp } from './features/customer'
import { StaffApp } from './features/staff'
import { useAuth } from './hooks/useAuth'
import { useCart } from './hooks/useCart'
import { useCatalog } from './hooks/useCatalog'
import { useOrders } from './hooks/useOrders'
import { useStaffAccounts } from './hooks/useStaffAccounts'

const POLL_INTERVAL_MS = 2000

export default function App() {
  const auth = useAuth()
  const catalog = useCatalog()
  const orderData = useOrders(auth.user)
  const staff = useStaffAccounts()
  const { cart, setCart, cartCount, addItem, clearCart } = useCart()

  const [page, setPage] = useState('home')
  const [activeOrder, setActiveOrder] = useState(null)
  const [reference, setReference] = useState('')

  const { refresh: refreshCatalog } = catalog
  const { refresh: refreshOrders } = orderData
  const { refresh: refreshStaff } = staff

  const refreshAll = useCallback(() => {
    refreshCatalog()
    refreshOrders()
    refreshStaff()
  }, [refreshCatalog, refreshOrders, refreshStaff])

  // Hydrate initial data and poll every 5 seconds so Customer & Staff stay in sync
  useEffect(() => {
    refreshAll()
    const timer = setInterval(refreshAll, POLL_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [refreshAll])

  const handlePlaceOrder = async (checkoutPayload) => {
    const order = await orderData.placeOrder(checkoutPayload, cart)
    setActiveOrder(order)
    clearCart()
    setPage('payment')
  }

  const handleSubmitPayment = async (order, refNumber) => {
    await orderData.submitPayment(order, refNumber)
    setReference(refNumber)
  }

  if (auth.showAuth) {
    return (
      <AuthScreen
        initialMode={auth.authMode}
        staffAccounts={staff.staffAccounts}
        onLogin={(loggedInUser) => {
          auth.login(loggedInUser)
          setPage('home')
        }}
        onBrowse={auth.browseAsGuest}
      />
    )
  }

  if (auth.role === 'staff' || auth.role === 'admin') {
    return (
      <StaffApp
        role={auth.role}
        user={auth.user}
        products={catalog.products}
        categories={catalog.categories}
        orders={orderData.orders}
        payments={orderData.payments}
        zones={catalog.zones}
        staffAccounts={staff.staffAccounts}
        notifications={orderData.notifications}
        unreadCount={orderData.unreadCount}
        onToggleAvailability={catalog.toggleAvailability}
        onSaveProduct={catalog.saveProduct}
        onArchiveProduct={catalog.archiveProduct}
        onCreateCategory={catalog.createCategory}
        onUpdateOrderStatus={orderData.updateOrderStatus}
        onVerifyPayment={orderData.verifyPayment}
        onRefundPayment={orderData.refundPayment}
        onSaveZone={catalog.saveZone}
        onToggleZone={catalog.toggleZone}
        onCreateStaff={staff.createStaff}
        onToggleStaff={staff.toggleStaff}
        onMarkNotificationRead={orderData.markNotificationRead}
        onMarkAllNotificationsRead={orderData.markAllNotificationsRead}
        logout={auth.logout}
      />
    )
  }

  return (
    <CustomerApp
      page={page}
      setPage={setPage}
      user={auth.user}
      role={auth.role}
      products={catalog.products}
      categories={catalog.categories}
      zones={catalog.zones}
      orders={orderData.orders}
      notifications={orderData.notifications}
      unreadCount={orderData.unreadCount}
      cart={cart}
      setCart={setCart}
      cartCount={cartCount}
      addToCart={addItem}
      activeOrder={activeOrder}
      setActiveOrder={setActiveOrder}
      reference={reference}
      onPlaceOrder={handlePlaceOrder}
      onSubmitPayment={handleSubmitPayment}
      onUpdateOrderStatus={orderData.updateOrderStatus}
      onSaveProfile={auth.saveProfile}
      onMarkNotificationRead={orderData.markNotificationRead}
      onMarkAllNotificationsRead={orderData.markAllNotificationsRead}
      openLogin={() => auth.openAuth('login')}
      logout={auth.logout}
      openSignUp={() => auth.openAuth('register')}
    />
  )
}
