export default function Hero() {
  return (
    <>
<header className="hero" id="top"><div className="wrap">
  <div>
    <h1 className="ld">Sip &amp;<br />Paint<svg className="swipe" viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true"><path d="M2 18 C60 4 120 26 180 12 S270 8 298 16 L296 28 C230 20 150 30 90 24 S20 28 4 26Z" fill="#F2A900"/></svg><small>by KO</small></h1>
    <p className="ld">Paint a canvas. Sip something cold. Eat well. Argue about whose sunset is better. You take the painting home.</p>
    <div className="ld"><a className="btn" href="https://wa.me/2348149772246?text=Hi%20KO%2C%20I%27d%20like%20to%20book%20a%20Sip%20and%20Paint%20experience" target="_blank" rel="noopener">Book on WhatsApp</a> <a className="btn alt" href="#experiences">See the packages</a></div>
  </div>
  <div className="collage" aria-label="Photo collage placeholders">
    {/* PHOTOS: replace each .ph with <img src alt /> keeping the class for the frame look */}
    <div className="ph im" role="img" aria-label="Nine guests on a yellow sofa holding up their finished paintings" style={{"--c": "var(--marigold)", left: "4%", top: "0", width: "58%", aspectRatio: "4/5", transform: "rotate(-3deg)", "--im": "var(--i8)", "--pos": "50% 60%"}}></div>
    <div className="ph im" role="img" aria-label="A guest in a blue pleated dress pulling a face beside her painting of two cheering wine glasses" style={{"--c": "var(--green)", right: "0", top: "14%", width: "46%", aspectRatio: "1", transform: "rotate(3deg)", "--im": "var(--i2)", "--pos": "50% 25%"}}></div>
    <div className="ph im" role="img" aria-label="Two friends smiling and holding up their popcorn and beach paintings" style={{"--c": "var(--blush)", left: "18%", bottom: "0", width: "52%", aspectRatio: "3/2", transform: "rotate(-1deg)", "--im": "var(--i4)", "--pos": "50% 35%"}}></div>
    <svg className="scrib" style={{right: "2%", bottom: "6%", width: "110px", color: "var(--clay)"}} viewBox="0 0 120 90" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden="true"><path d="M6 8c40 4 70 20 82 60M70 62l18 8 4-20"/></svg>
  </div>
</div></header>
    </>
  );
}
