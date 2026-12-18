export default function Venue() {
  return (
    <>
<section className="venue" id="varuna"><div className="wrap">
  <div>
    <h2 className="rv">Varuna <span>by the Good Beach</span></h2>
    <p style={{marginTop: "20px"}}>Our first home. Same paint, two moods.</p>
    <div className="sets"><div><b>Restaurant</b><br />Indoors, polished, a proper table for your brushes and your starter.</div><div><b>Poolside</b><br />Open air, jollof, and your canvas catching the afternoon light.</div></div>
    <address style={{fontStyle: "normal"}}>1561, Ahmadu Bello Way, opposite Los Angeles Mall, Abuja, FCT</address>
    <p style={{marginTop: "18px"}}><a className="btn" href="https://www.google.com/maps/search/?api=1&query=Varuna+by+the+Good+Beach+1561+Ahmadu+Bello+Way+Abuja" target="_blank" rel="noopener">Get directions</a> <a className="btn alt" href="#varuna-packages">See the packages</a></p>
  </div>
  <div className="vph" aria-label="Venue photo placeholders">
    <div className="ph im" role="img" aria-label="A guest painting a canvas beside the pool at Varuna" style={{"--c": "var(--cobalt)", left: "0", top: "0", width: "58%", aspectRatio: "4/5", transform: "rotate(-2deg)", "--im": "var(--i6)", "--pos": "50% 50%"}}></div>
    <div className="ph im" role="img" aria-label="A guest in a white top looking down at her painting on a lounge sofa" style={{"--c": "var(--marigold)", right: "0", bottom: "0", width: "52%", aspectRatio: "1", transform: "rotate(2.5deg)", "--im": "var(--i5)", "--pos": "50% 40%"}}></div>
  </div>
</div></section>
    </>
  );
}
