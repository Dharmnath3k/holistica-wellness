import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { servicesService } from "../../services/servicesService";
import { CheckCircle, CircleDot } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Services.css";

export default function Services() {
  const { language, t } = useLanguage();
  const [allServices, setAllServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fetch the 10 services from server config
  const fetchServicesData = async () => {
    try {
      setLoading(true);
      setError(false);
      const res = await servicesService.getServicesData();
      const items = res[language] || [];
      setAllServices(items);
      setFilteredServices(items);
    } catch (err) {
      console.error("Error loaded clinic services:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServicesData();
  }, [language]);

  // Handle local Category filtering
  useEffect(() => {
    if (activeCategory === "all") {
      setFilteredServices(allServices);
    } else {
      setFilteredServices(allServices.filter((s) => s.type === activeCategory));
    }
  }, [activeCategory, allServices]);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  if (loading) {
    return (
      <div id="services-loader" className="container text-center section-padding" style={{ marginTop: "120px" }}>
        <div className="spinner-border text-success" role="status"></div>
        <p className="mt-3 text-muted">{t("loading_data")}</p>
      </div>
    );
  }

  return (
    <div id="services-view-container" className="services-container" style={{ marginTop: "75px" }}>
      
      {/* 1. HEADER SECTION */}
      <section 
        id="services-hero-header" 
        className="premium-hero-header" 
        style={{ backgroundImage: "url('/images/photo-1540555700478-4be289fbecef.jpg')" }}
      >
        <div className="container-lg text-center">
          <span className="premium-hero-subtitle">
            {language === "en" ? "Bilingual Treatment Directory" : "द्विभाषी उपचार निर्देशिका"}
          </span>
          <h1 className="premium-hero-title">{t("all_services")}</h1>
          <p className="premium-hero-description">
            {language === "en"
              ? "Combining ancient Ayurvedic hand pressure maps with advanced electro-therapeutic machines for systemic body alignment."
              : "शारीरिक संतुलन और आरोग्यता के लिए प्राचीन आयुर्वेदिक हस्त दबाव मर्मो को आधुनिक इलेक्ट्रॉनिक थेरेपी के साथ समन्वित करना।"
            }
          </p>
        </div>
      </section>

      {/* 2. CATEGORY FILTER CONTROLLER */}
      <section id="filters-controller-bar" className="pt-5 pb-3">
        <div className="container-lg">
          <div className="service-filters" data-aos="fade-up">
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
              {t("classical_therapies")}
            </button>
            <button
              onClick={() => setActiveCategory("machine")}
              className={`filter-pill ${activeCategory === "machine" ? "active" : ""}`}
            >
              {t("modern_machines")}
            </button>
          </div>
        </div>
      </section>

      {/* 3. DYNAMIC SERVICES GRID */}
      <section id="services-grid-list" className="pb-5">
        <div className="container-lg">
          <div className="row g-4 justify-content-center">
            {filteredServices.map((service, index) => (
              <div
                key={service.id}
                className="col-12 col-md-6 col-lg-4"
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 100}
              >
                <div className="border border-light rounded-4 bg-white h-100 shadow-sm-soft overflow-hidden transition-all home-hover-pill">
                  {/* Service Image banner & Category badge */}
                  <div className="service-img-wrapper">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="service-card-img"
                    />
                    <span className="service-badge">
                      {service.type === "therapy" ? "Healing Therapy" : "Advanced Device"}
                    </span>
                  </div>

                  {/* Body Details */}
                  <div className="service-card-body">
                    <div>
                      <h4 className="fw-bold text-success mb-2" style={{ color: "#1B4332", fontSize: "1.25rem" }}>
                        {service.title}
                      </h4>
                      <p className="text-secondary small mb-4 lh-relaxed" style={{ minHeight: "75px" }}>
                        {service.description}
                      </p>

                      {/* Bullet Benefits */}
                      <div className="mb-4">
                        {service.benefits?.map((benefit, bIdx) => (
                          <div key={bIdx} className="benefit-bullet mb-2 small text-muted">
                            <CheckCircle size={15} style={{ color: "#40916C", minWidth: "15px" }} />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      to="/contact"
                      className="btn btn-outline-success rounded-pill w-100 py-2 btn-sm fw-bold mt-2"
                      style={{ color: "#2D6A4F", borderColor: "#D8F3DC" }}
                    >
                      {t("book_now")}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
