import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap narrow center">
        <p className="big-emoji" aria-hidden>🏕️</p>
        <h1>Lost in the Woods</h1>
        <p className="lead dark-lead">That page wandered off. Let&apos;s get you back to the candy.</p>
        <Link href="/shop" className="btn btn-candy">Go to the Shop</Link>
      </div>
    </section>
  );
}
