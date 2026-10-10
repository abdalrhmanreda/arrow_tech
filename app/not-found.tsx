import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import Icon from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <>
      <Navbar currentPath="" />
      <main id="main" className="container not-found">
        <span className="eyebrow">Error 404</span>
        <h1 className="section-title">Page not found</h1>
        <p className="section-description">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-primary">
            <Icon name="arrowLeft" />
            Back to home
          </Link>
          <Link href="/#contact" className="btn btn-secondary">
            Contact us
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
