export function TimeSlots({ value, onChange }) {
  const slots = ['2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM', '11:00 PM', '12:00 AM']
  return (
    <div className="slots">
      {slots.map((s) => (
        <button type="button" key={s} className={value === s ? 'active' : ''} onClick={() => onChange(s)}>
          {s}
        </button>
      ))}
    </div>
  )
}
