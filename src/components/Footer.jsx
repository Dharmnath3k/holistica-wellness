import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { HeartPulse, Phone, Mail, MapPin, Calendar, Compass, ShieldAlert } from "lucide-react";
import { Logo } from "./Logo";

export const Footer = () => {
  const { language, t } = useLanguage();

  return (
    <footer id="main-app-footer" className="bg-dark text-light pt-5 pb-3 mt-auto" style={{ backgroundColor: "#0b1a13" }}>
      <div className="container-lg">
        <div className="row g-4 justify-content-between mb-5">
          
          {/* Brand Presentation Column */}
          <div className="col-12 col-md-4 col-lg-3">
            <Link to="/" className="d-flex align-items-center text-decoration-none mb-3">
              <Logo width="190px" variant="dark" />
            </Link>
            <p className="text-light small lh-lg" style={{ color: "#e2e8f0", fontSize: "0.85rem", opacity: 0.95 }}>
              {t("footer_text")}
            </p>
            
            {/* Certifications Assurances Badge */}
            <div className="mt-3 p-3 rounded" style={{ backgroundColor: "rgba(255, 255, 255, 0.05)", border: "1px solid rgba(82, 183, 136, 0.25)" }}>
              <span className="text-uppercase d-block fw-bold mb-1" style={{ fontSize: '0.68rem', color: '#52B788', letterSpacing: '0.12em' }}>
                🛡️ CERTIFIED EXCELLENCE
              </span>
              <span className="text-light d-block" style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>
                {language === "en" ? " Uttarakhand Alternate Medical Registry Approved Healers." : "उत्तराखंड वैकल्पिक चिकित्सा परिषद द्वारा सत्यापित विशेषज्ञ।"}
              </span>
            </div>
          </div>

          {/* Quick Specialties column */}
          <div className="col-12 col-sm-6 col-md-3 col-lg-2">
            <h5 className="text-white fw-bold mb-3 small text-uppercase" style={{ letterSpacing: "0.08em", fontSize: '0.9rem', color: '#ffd700' }}>
              {language === "en" ? "Symptom Specialities" : "प्रमुख स्वास्थ्य सेवाएं"}
            </h5>
            <ul className="list-unstyled d-flex flex-column gap-2 small" style={{ color: "#e2e8f0" }}>
              <li className="py-1 border-bottom border-dark-subtle" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>• {language === "en" ? "Cervical Spondylosis" : "सर्वाइकल स्पॉन्डिलाइटिस"}</li>
              <li className="py-1 border-bottom border-dark-subtle" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>• {language === "en" ? "Sciatica & backache" : "साइटिका एवं कमर दर्द"}</li>
              <li className="py-1 border-bottom border-dark-subtle" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>• {language === "en" ? "Osteoarthritis Knee" : "घुटने एवं जोड़ों का दर्द"}</li>
              <li className="py-1 border-bottom border-dark-subtle" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>• {language === "en" ? "Insomnia & stress" : "अनिद्रा एवं मानसिक तनाव"}</li>
              <li className="py-1 border-bottom border-dark-subtle" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>• {language === "en" ? "Gastric disorders" : "गैस एवं पाचन संबंधी विकार"}</li>
              <li className="py-1 border-bottom border-dark-subtle" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>• {language === "en" ? "Migraine & headache" : "माइग्रेन एवं आधासीसी"}</li>
            </ul>
          </div>

          {/* Quick Navigation column */}
          <div className="col-6 col-sm-6 col-md-2 col-lg-2">
            <h5 className="text-white fw-bold mb-3 small text-uppercase" style={{ letterSpacing: "0.08em", fontSize: '0.9rem', color: '#ffd700' }}>
              {t("quick_links")}
            </h5>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li className="py-1 border-bottom border-dark-subtle" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                <Link to="/" className="text-decoration-none text-light transition-all hover-white-text" style={{ color: "#e2e8f0" }}>
                  {t("home")}
                </Link>
              </li>
              <li className="py-1 border-bottom border-dark-subtle" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                <Link to="/about" className="text-decoration-none text-light transition-all hover-white-text" style={{ color: "#e2e8f0" }}>
                  {t("about")}
                </Link>
              </li>
              <li className="py-1 border-bottom border-dark-subtle" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                <Link to="/services" className="text-decoration-none text-light transition-all hover-white-text" style={{ color: "#e2e8f0" }}>
                  {t("services")}
                </Link>
              </li>
              <li className="py-1 border-bottom border-dark-subtle" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                <Link to="/gallery" className="text-decoration-none text-light transition-all hover-white-text" style={{ color: "#e2e8f0" }}>
                  {t("gallery")}
                </Link>
              </li>
              <li className="py-1 border-bottom border-dark-subtle" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                <Link to="/social-videos" className="text-decoration-none text-light transition-all hover-white-text" style={{ color: "#e2e8f0" }}>
                  {t("social")}
                </Link>
              </li>
              <li className="py-1 border-bottom border-dark-subtle" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                <Link to="/contact" className="text-decoration-none text-light transition-all hover-white-text" style={{ color: "#e2e8f0" }}>
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Timings, Address & Contact Column */}
          <div className="col-12 col-md-3 col-lg-3">
            <h5 className="text-white fw-bold mb-3 small text-uppercase" style={{ letterSpacing: "0.08em", fontSize: '0.9rem', color: '#ffd700' }}>
              {language === "en" ? "Timings & Address" : "पता एवं समय विवरण"}
            </h5>
            <ul className="list-unstyled d-flex flex-column gap-3 text-light small">
              <li className="d-flex align-items-start gap-2 py-1 border-bottom border-dark-subtle" style={{ borderColor: 'rgba(255,255,255,0.04)', color: "#e2e8f0" }}>
                <MapPin size={16} className="text-success mt-1 flex-shrink-0" style={{ color: "#52B788" }} />
                <span>{t("address.en") === "Near Gyan Jewellers, Tanakpur, Champawat District, Uttarakhand - 262309" ? "Near Gyan Jewellers, Tanakpur, Uttarakhand - 262309" : t("address.hi")}</span>
              </li>
              <li className="d-flex align-items-start gap-2 py-1 border-bottom border-dark-subtle" style={{ borderColor: 'rgba(255,255,255,0.04)', color: "#e2e8f0" }}>
                <Calendar size={16} className="text-success mt-1 flex-shrink-0" style={{ color: "#52B788" }} />
                <span>
                  <strong style={{ color: '#fff' }}>{language === 'en' ? 'Clinic Hours:' : 'ओपीडी समय:'}</strong><br />
                  {language === 'en' ? 'Mon - Sat: 8 AM - 1 PM, 4 PM - 8 PM' : 'सोम - शनि: ८ पूर्वाह्न - १ दोपहर, ४ अपराह्न - ८ रात्रि'}<br />
                  <span className="text-success fw-semibold" style={{ color: '#52B788' }}>{language === 'en' ? 'Sunday: Reiki Camps (Pre-Booked)' : 'रविवार: रेकी शिविर (पूर्व-पंजीकृत)'}</span>
                </span>
              </li>
              <li className="d-flex align-items-center gap-2 py-1 border-bottom border-dark-subtle" style={{ borderColor: 'rgba(255,255,255,0.04)', color: "#e2e8f0" }}>
                <Phone size={16} className="text-success flex-shrink-0" style={{ color: "#52B788" }} />
                <span>+91 8865091102 / +91 8279924781</span>
              </li>
              <li className="d-flex align-items-center gap-2 py-1" style={{ color: "#e2e8f0" }}>
                <Mail size={16} className="text-success flex-shrink-0" style={{ color: "#52B788" }} />
                <span>info@holisticawellness.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="border-top pt-3 mt-4 text-center" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <p className="small mb-0" style={{ color: "#ffffff" }}>
            &copy; {new Date().getFullYear()} {t("all_rights_reserved")} | {language === "en" ? "Made with ❤️ for Holistica Center" : "होलिस्टिका सेंटर के लिए ❤️ से निर्मित"}
          </p>
        </div>

      </div>
    </footer>
  );
};
