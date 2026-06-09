import React, { useState, useEffect } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { galleryService } from "../../services/galleryService";
import { X, ArrowLeft, ArrowRight, Expand } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Gallery.css";

export default function Gallery() {
  const { language, t } = useLanguage();
  const [images, setImages] = useState([]);
  const [filteredImages, setFilteredImages] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  
  // Lightbox controllers
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchGalleryData = async () => {
    try {
      setLoading(true);
      setError(false);
      const res = await galleryService.getGalleryData();
      setImages(res);
      setFilteredImages(res);
    } catch (err) {
      console.error("Error loaded clinic gallery:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGalleryData();
  }, []);

  // Sync Category Filter
  useEffect(() => {
    if (activeCategory === "all") {
      setFilteredImages(images);
    } else {
      setFilteredImages(images.filter((img) => img.category === activeCategory));
    }
  }, [activeCategory, images]);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // Keyboard controls for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === -1) return;
      if (e.key === "Escape") setLightboxIndex(-1);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredImages]);

  const handleNext = () => {
    setLightboxIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  if (loading) {
    return (
      <div id="gallery-loader" className="container text-center section-padding" style={{ marginTop: "120px" }}>
        <div className="spinner-border text-success" role="status"></div>
        <p className="mt-3 text-muted">{t("loading_data")}</p>
      </div>
    );
  }

  return (
    <div id="gallery-view-container" className="gallery-container" style={{ marginTop: "75px" }}>
      
      {/* 1. HEADER HERO */}
      <section 
        id="gallery-hero-header" 
        className="premium-hero-header" 
        style={{ backgroundImage: "url('/images/photo-1545205597-3d9d02c29597.jpg')" }}
      >
        <div className="container-lg text-center">
          <span className="premium-hero-subtitle">
            {language === "en" ? "Visual Transparency" : "दृश्य पारदर्शिता"}
          </span>
          <h1 className="premium-hero-title">{t("gallery")}</h1>
          <p className="premium-hero-description">
            {language === "en"
              ? "View actual photographs of our clinical apparatus, massage beds, therapeutic tools, and peaceful healing rooms in Uttarakhand."
              : "उत्तराखंड में हमारे विलासिता उपकरण, मर्म चिकित्सा बेड, चिकित्सीय उपकरण और शांत उपचार कक्षों की वास्तविक तस्वीरें देखें।"
            }
          </p>
        </div>
      </section>

      {/* 2. CATEGORIES FILTER BAR */}
      <section id="gallery-filters-bar" className="pt-5 pb-3">
        <div className="container-lg">
          <div className="d-flex justify-content-center gap-2 flex-wrap" data-aos="fade-up">
            <button
              onClick={() => setActiveCategory("all")}
              className={`filter-pill ${activeCategory === "all" ? "active" : ""}`}
            >
              {t("filter_all")}
            </button>
            <button
              onClick={() => setActiveCategory("therapy")}
              className={`filter-pill ${activeCategory === "therapy" ? "active" : ""}`}
            >
              {t("filter_therapy")}
            </button>
            <button
              onClick={() => setActiveCategory("machines")}
              className={`filter-pill ${activeCategory === "machines" ? "active" : ""}`}
            >
              {t("filter_machines")}
            </button>
            <button
              onClick={() => setActiveCategory("center")}
              className={`filter-pill ${activeCategory === "center" ? "active" : ""}`}
            >
              {t("filter_center")}
            </button>
          </div>
        </div>
      </section>

      {/* 3. BENTO/MASONRY GALLERY GRID */}
      <section id="gallery-grid-section" className="pb-5">
        <div className="container-lg">
          <div className="gallery-grid" data-aos="fade-up">
            {filteredImages.map((item, index) => (
              <div
                key={item.id}
                className="gallery-item"
                onClick={() => setLightboxIndex(index)}
              >
                <img
                  src={item.image}
                  alt={item.title[language] || item.title["en"]}
                  className="gallery-img"
                />
                
                {/* Visual hover mask card overlay */}
                <div className="gallery-mask">
                  <div className="gallery-caption w-100">
                    <span className="gallery-cat-tag">{item.category}</span>
                    <h5 className="fw-bold mb-0 text-white d-flex align-items-center justify-content-between">
                      <span>{item.title[language] || item.title["en"]}</span>
                      <Expand size={16} />
                    </h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LIGHTBOX MODAL OVERLAY */}
      {lightboxIndex !== -1 && (
        <div id="gallery-lightbox" className="lightbox-modal" onClick={() => setLightboxIndex(-1)}>
          <button
            id="lightbox-close-header"
            className="lightbox-close"
            onClick={() => setLightboxIndex(-1)}
          >
            <X size={36} />
          </button>

          {/* Previous image controller */}
          <button
            id="lightbox-left-arrow"
            className="lightbox-btn-prev"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
          >
            <ArrowLeft size={24} />
          </button>

          {/* Current Lightboxed Image display */}
          <div className="lightbox-image-wrapper text-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={filteredImages[lightboxIndex]?.image}
              alt="Expanded view"
              className="lightbox-img"
            />
            <h4 className="lightbox-title">
              {filteredImages[lightboxIndex]?.title[language] || filteredImages[lightboxIndex]?.title["en"]}
            </h4>
          </div>

          {/* Next image controller */}
          <button
            id="lightbox-right-arrow"
            className="lightbox-btn-next"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
          >
            <ArrowRight size={24} />
          </button>
        </div>
      )}

    </div>
  );
}
