import { varunaPackages, brownLabelPackages, ekoSpinPackages, WA, W, AI } from '../lib/packages';

function Panel({ k, venue }) {
  const msg = `Hi KO, I\u2019d like to book ${k.n} (${k.t}, ${k.p} per person) at ${venue}.`;
  return (
    <article className={`panel ${k.c} rv`}>
      <h3>{k.n}</h3>
      <p className="t">{k.t}</p>
      <p className="price">{k.p}</p>
      <p className="sub">{k.u || 'per person, tax inclusive. ' + k.s}</p>
      <ul>
        {k.own ? (
          k.l.map((x) => Array.isArray(x) ? <li key={x[0]}><b>{x[0]}:</b> {x[1]}</li> : <li key={x}>{x}</li>)
        ) : (
          <>
            {k.l.map(([a, b]) => (
              <li key={a}><b>{a}:</b> {Array.isArray(b) ? b.join('; ') : b}</li>
            ))}
            <li>{W}</li>
            <li>{AI}</li>
          </>
        )}
      </ul>
      <a className="btn" target="_blank" rel="noopener" href={WA + encodeURIComponent(msg)}>Book this one</a>
    </article>
  );
}

export default function Packages() {
  return (
    <section className="pk" id="experiences">
      <div className="wrap">
        <h2 className="rv">Pick your canvas.</h2>
        <p>Prices are per person, in Naira.</p>
        <div className="pk-jump" aria-label="Jump to a venue's packages">
          <a href="#varuna-packages">Varuna · Abuja</a>
          <a href="#brown-label-packages">Brown Label · Abuja</a>
          <a href="#eko-spin-packages">Eko Spin · Lagos</a>
        </div>
        <h3 className="vh" id="varuna-packages">At Varuna by the Good Beach</h3>
        <div className="pk-grid">
          {varunaPackages.map((k) => <Panel key={k.n} k={k} venue="Varuna by the Good Beach" />)}
        </div>
        <h3 className="vh" id="brown-label-packages">At Brown Label, Wuse Zone 6</h3>
        <div className="pk-grid two">
          {brownLabelPackages.map((k) => <Panel key={k.n} k={k} venue="Brown Label, Wuse Zone 6" />)}
        </div>
        <h3 className="vh" id="eko-spin-packages">At Eko Spin, Ikate Elegushi</h3>
        <div className="pk-grid three">
          {ekoSpinPackages.map((k) => <Panel key={k.n} k={k} venue="Eko Spin, Ikate Elegushi" />)}
        </div>
      </div>
    </section>
  );
}
