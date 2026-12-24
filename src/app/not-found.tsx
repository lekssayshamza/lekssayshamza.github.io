import Link from "next/link";
export const metadata = {
  title: "Page not found · Hamza Lekssays",
  robots: { index: false },
};
export default function NotFound() {
  return (
    <div className="inner">
      <small>404</small>
      <h1>
        Page not found<em>.</em>
      </h1>
      <Link href="/" className="primary">
        Return home →
      </Link>
    </div>
  );
}
