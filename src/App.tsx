// src/App.tsx
import { Component, lazy, Suspense, type ReactNode } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";

const Home = lazy(() => import("./routes/Home"));
const About = lazy(() => import("./routes/About"));
const Services = lazy(() => import("./routes/Services"));
const Blog = lazy(() => import("./routes/Blog"));
const Contact = lazy(() => import("./routes/Contact"));
const BlogPost = lazy(() => import("./routes/BlogPost"));
const Profile = lazy(() => import("./routes/Profile"));

// Catches runtime errors so they display clearly instead of a blank white screen
class RouteErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-black p-6 text-red-400 font-mono text-sm">
          <p className="font-bold text-white mb-2">Application Error:</p>
          <pre className="whitespace-pre-wrap">{this.state.error.message}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

// Static LCP text fallback component to prevent duplication
const HomeStaticFallback = () => (
  <p className="mb-5 max-w-72 font-robert-regular text-white lcp-static-fallback">
    त्रिपुरास्या महादेवी भुक्ति-मुक्ति-फल-प्रदा। न गुरोः सदृशं वस्तु न देवः शङ्करोपमः॥ न च कौलात् परो योगी न विद्या त्रैपुरी समा। न च शा…
  </p>
);

// Fallback spinner for standard pages
const PageLoadingSpinner = () => <div className="loading-spinner" />;

export default function App() {
  return (
    <RouteErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route
              index
              element={
                <Suspense fallback={<HomeStaticFallback />}>
                  <Home />
                </Suspense>
              }
            />
            <Route
              path="about-us"
              element={
                <Suspense fallback={<PageLoadingSpinner />}>
                  <About />
                </Suspense>
              }
            />
            <Route
              path="services"
              element={
                <Suspense fallback={<PageLoadingSpinner />}>
                  <Services />
                </Suspense>
              }
            />
            <Route
              path="blog"
              element={
                <Suspense fallback={<PageLoadingSpinner />}>
                  <Blog />
                </Suspense>
              }
            />
            <Route
              path="contact"
              element={
                <Suspense fallback={<PageLoadingSpinner />}>
                  <Contact />
                </Suspense>
              }
            />
            <Route
              path=":slug"
              element={
                <Suspense fallback={<PageLoadingSpinner />}>
                  <BlogPost />
                </Suspense>
              }
            />
            <Route
              path="profile"
              element={
                <Suspense fallback={<PageLoadingSpinner />}>
                  <Profile />
                </Suspense>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </RouteErrorBoundary>
  );
}
