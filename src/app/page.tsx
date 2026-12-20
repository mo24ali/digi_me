import Link from "next/link";

export default function Home() {
  return <main className="landing"><div className="landing-mark">J<span>·</span>S</div><p className="eyebrow">A better way to gather</p><h1>Your table,<br/><em>one tap away.</em></h1><p className="landing-copy">Beautiful digital menus and thoughtful guest experiences, made for the neighborhood places we love.</p><Link className="button button-dark" href="/menu/demo-cafe">Explore the demo café <span aria-hidden="true">↗</span></Link><div className="landing-note">NFC · QR · GOOD HOSPITALITY</div></main>;
}
