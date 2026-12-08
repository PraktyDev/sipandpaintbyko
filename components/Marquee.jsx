const words = ['Sip', 'Paint', 'Laugh', 'Repeat', 'Eat well', 'Take it home'];

export default function Marquee() {
  const run = Array.from({ length: 4 }).flatMap((_, r) => words.map((x) => [x, r]));
  return (
    <div className="mq" aria-hidden="true">
      <div>{run.map(([x, r]) => <span key={x + r}>{x}<b>✦</b></span>)}</div>
    </div>
  );
}
