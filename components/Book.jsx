import BookingForm from './BookingForm';

export default function Book() {
  return (
    <>
<section className="book" id="book"><div className="wrap">
  <div>
    <h2>Your seat is waiting.</h2>
    <a className="big" href="mailto:sipandpaintbyko@gmail.com">sipandpaintbyko@gmail.com</a>
    <a className="big" href="https://wa.me/2348149772246" target="_blank" rel="noopener">+234 814 977 2246 (WhatsApp)</a>
  </div>
  <BookingForm />
</div></section>
    </>
  );
}
