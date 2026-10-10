import Link from "next/link";

/** Arrow Tech logo lockup. Uses a small raster mark instead of the 640 KB logo.svg. */
export default function Brand({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="brand">
      <img src="/logo-mark.png" alt="" width={28} height={28} />
      <span>
        Arrow <span>Tech</span>
      </span>
    </Link>
  );
}
