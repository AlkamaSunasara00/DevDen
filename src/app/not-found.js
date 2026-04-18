import Link from "next/link";
import { SearchX, TerminalSquare } from "lucide-react";

export default function NotFound() {
  return (
    <section className="empty-shell">
      <div className="empty-shell__icon">
        <SearchX />
      </div>
      <p className="eyebrow">Unknown Route</p>
      <h1 className="section-title">That tool couldn&apos;t be found.</h1>
      <p className="section-copy">
        The DevDen registry does not include this route. Jump back to the
        dashboard and pick a tool from the catalog instead.
      </p>
      <div className="button-row">
        <Link className="button button--primary" href="/">
          <TerminalSquare />
          Back to Dashboard
        </Link>
      </div>
    </section>
  );
}
