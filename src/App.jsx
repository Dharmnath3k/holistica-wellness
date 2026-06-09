import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

// Lazy / direct imported screen pages
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Services from "./pages/Services/Services";
import Gallery from "./pages/Gallery/Gallery";
import SocialVideos from "./pages/SocialVideos/SocialVideos";
import Contact from "./pages/Contact/Contact";

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="d-flex flex-column min-vh-100 bg-light">
          {/* Global Header */}
          <Header />

          {/* Core Routed Workspace contents */}
          <main className="flex-grow-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/social-videos" element={<SocialVideos />} />
              <Route path="/contact" element={<Contact />} />
              {/* Fallback redirect */}
              <Route path="*" element={<Home />} />
            </Routes>
          </main>

          {/* Global Full-Featured Footer */}
          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
