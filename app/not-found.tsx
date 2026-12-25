import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="font-display text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 text-sm text-slate-600">That decal or page is not in the catalog.</p>
      <Link href="/shop" className="mt-6 inline-flex rounded-full bg-sd-orange px-4 py-2 text-sm font-semibold text-white">
        Back to shop
      </Link>
    </div>
  );
}
