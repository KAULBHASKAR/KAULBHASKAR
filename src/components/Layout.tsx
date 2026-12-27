// src/components/Layout.tsx
import { lazy, Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Helmet } from "react-helmet-async";
import Navbar from "./Navbar";

const Footer = lazy(() => import("./Footer"));
// Split the WhatsApp Widget into its own separate chunk
const WhatsAppWidget = lazy(() =>
  import("./WhatsAppWidget").then((module) => ({
    default: module.WhatsAppWidget,
  }))
);

function RouteScrollReset() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Helmet>
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <RouteScrollReset />

      <header className="layout-header">
        <Navbar />
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      {/* Wrap with Suspense so it loads in the background */}
      <Suspense fallback={null}>
        <WhatsAppWidget
          phoneNumber="919934418459"
          message="Hi! I have a question about your services."
        />
      </Suspense>
    </div>
  );
}
