export default function Gallery() {
  return (
    <>
<section className="gal"><div className="wrap">
  <h2 className="rv">The wall of fame.</h2>
  <div className="wall" aria-label="Gallery placeholders">
    {/* GALLERY: swap in real event photos */}
    <div className="ph im" role="img" aria-label="A guest in a bright printed dress holding up her painting" style={{"--c": "var(--blush)", left: "0", top: "0", aspectRatio: "4/5", transform: "rotate(-4deg)", "--im": "var(--i3)", "--pos": "50% 50%"}}></div>
    <div className="ph im" role="img" aria-label="A smiling guest holding her finished portrait canvas" style={{"--c": "var(--marigold)", left: "30%", top: "60px", aspectRatio: "1", transform: "rotate(3deg)", "--im": "var(--i1)", "--pos": "50% 75%"}}></div>
    <div className="ph im" role="img" aria-label="Guests painting at the Brown Label counter" style={{"--c": "var(--cobalt)", right: "0", top: "0", aspectRatio: "3/4", transform: "rotate(-1.5deg)", "--im": "var(--i7)", "--pos": "50% 60%"}}></div>
    <div className="ph im" role="img" aria-label="Guests lined up on a sofa holding their paintings" style={{"--c": "var(--clay)", left: "12%", bottom: "0", aspectRatio: "3/2", transform: "rotate(2deg)", "--im": "var(--i8)", "--pos": "50% 78%"}}></div>
    <div className="ph im" role="img" aria-label="A guest painting at the edge of the pool" style={{"--c": "var(--green)", right: "8%", bottom: "10px", aspectRatio: "1", transform: "rotate(-3deg)", "--im": "var(--i6)", "--pos": "60% 40%"}}></div>
  </div>
</div></section>
    </>
  );
}
