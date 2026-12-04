import { Button, Icon, Logo } from '../../../components/ui/index'

export function PaymentWaiting({ go }) {
  return (
    <div className="center-shell">
      <Logo />
      <div className="result-card">
        <span className="result-icon pending-icon">
          <Icon name="clock" size={32} />
        </span>
        <span className="eyebrow">PAYMENT PENDING</span>
        <h1>Waiting for payment verification</h1>
        <p>Your reference number was submitted. The café will prepare your order only after the payment is verified.</p>
        <Button className="w-full" onClick={() => go('orders')}>
          View my order
        </Button>
        <small>We’ll notify you when the payment is successful or failed.</small>
      </div>
    </div>
  )
}
