'use client';
import { WA } from '../lib/packages';

// No backend: the form opens WhatsApp with the details prefilled.
export default function BookingForm() {
  function onSubmit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const m = `Hi KO, I'd like to book.\nName: ${d.name}\nPhone: ${d.phone}\nPackage: ${d.pkg}\nDate: ${d.date || 'flexible'}\nGuests: ${d.guests}\nNote: ${d.msg || '-'}`;
    window.open(WA + encodeURIComponent(m), '_blank', 'noopener');
  }
  return (
<form onSubmit={onSubmit}>
    <label>Name<input name="name" required autoComplete="name" /></label>
    <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
    <label>Package<select name="pkg"><option>The Palette (Varuna)</option><option>The Atelier (Varuna)</option><option>The Easel (Varuna)</option><option>The Canvas (Varuna)</option><option>The Easy Pour (Varuna)</option><option>The Classic Canvas (Brown Label)</option><option>The Signature Canvas (Brown Label)</option><option>Brew &amp; Brush (Eko Spin)</option><option>Iced Palette (Eko Spin)</option><option>Paint &amp; Plate (Eko Spin)</option><option>Not sure yet</option></select></label>
    <div className="two"><label>Preferred date<input name="date" type="date" /></label><label>Guests<input name="guests" type="number" min="1" defaultValue="2" /></label></div>
    <label>Message<textarea name="msg" rows="3"></textarea></label>
    <button className="btn" type="submit">Send on WhatsApp</button>
  </form>
  );
}
