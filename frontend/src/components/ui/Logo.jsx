export function Logo({ light = false }) {
  return (
    <div className={`logo ${light ? 'logo-light' : ''}`}>
      <img className="logo-image" src="/favicon1.png" alt="Pucào Café" />
    </div>
  )
}
