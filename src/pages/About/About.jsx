import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { doctorService } from "../../services/doctorService";
import { Award, Shield, UserCheck, Heart, Check } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./About.css";

export default function About() {
  const { language, t } = useLanguage();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchDoctorData = async () => {
    try {
      setLoading(true);
      setError(false);
      const res = await doctorService.getDoctorData();
      setDoctors(res[language] || []);
    } catch (err) {
      console.error("Error loaded doctor profiles:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctorData();
  }, [language]);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // Professional Interactive Path timeline data (Bilingual)
  const timelineData = {
    en: [
      {
        year: "2010",
        title: "Establishment of Alternative Medicine graduation",
        desc: "Completed B.A.M.S (Alt. Med) starting professional studies on reflex zones and cellular energy flow.",
      },
      {
        year: "2014",
        title: "Grandmaster Reiki Accreditations",
        desc: "Successfully achieved Reiki Grandmaster status from renowned spiritual gurus, studying aura and seventy thousand nadis paths.",
      },
      {
        year: "2018",
        title: "Founding Holistica Sanctuary in Tanakpur",
        desc: "Opened the clinic center in Tanakpur to treat patients of Champawat and surrounding district communities.",
      },
      {
        year: "2022",
        title: "Advanced Technological Synthesis",
        desc: "Integrated computer diagnostics including Aculife, Blood Circulation Massagers (BCM) and bio-magnetic therapies.",
      },
    ],
    hi: [
      {
        year: "2010",
        title: "अल्टरनेटिव मेडिसिन ग्रेजुएशन",
        desc: "बी.ए.एम.एस (Alt. Med) पूरा करके रिफ्लेक्स जोन और सेलुलर ऊर्जा प्रवाह पर गहरा पेशेवर अध्ययन किया।",
      },
      {
        year: "2014",
        title: "रेकी ग्रैंडमास्टर प्रमाणन",
        desc: "प्रसिद्ध आध्यात्मिक गुरुओं से आभा और सत्तर हजार नाड़ियों के मार्ग का अध्ययन करके रेकी ग्रैंडमास्टर की उपाधि प्राप्त की।",
      },
      {
        year: "2018",
        title: "टनकपुर में होलिस्टिका वेलनेस स्थापना",
        desc: "चंपावत और आसपास के ग्रामीण क्षेत्रों के लोगों की सहायता के लिए टनकपुर में औषधालय की स्थापना की।",
      },
      {
        year: "2022",
        title: "आधुनिक इलेक्ट्रॉनिक मशीनों का समन्वय",
        desc: "एक्यूलाइफ डायग्नोसिस, बीसीएम ब्लड सर्कुलेटर और इलेक्ट्रॉनिक स्टिमुलेटर्स मशीनों को उपचार प्रक्रियाओं में शामिल किया।",
      },
    ],
  };

  const currentTimeline = timelineData[language] || timelineData["en"];

  // Core Sanctuary Perks
  const perks = {
    en: [
      {
        title: "No Negative Side Effects",
        desc: "We utilize natural body triggers and electromagnetic stimulations with zero chemical medications.",
        icon: <Shield size={24} />,
      },
      {
        title: "Root Cause Diagnosis",
        desc: "Using advanced bio-magnetic hand pointing devices to accurately map visceral stress blocks.",
        icon: <UserCheck size={24} />,
      },
      {
        title: "Cosmic Integration",
        desc: "Harmonizing physiological muscles while treating chakras and cosmic pranic levels simultaneously.",
        icon: <Heart size={24} />,
      },
    ],
    hi: [
      {
        title: "दुष्परिणाम रहित प्राकृतिक उपचार",
        desc: "हम शून्य रासायनिक दवाओं के साथ प्राकृतिक शारीरिक ट्रिगर्स और इलेक्ट्रोमैग्नेटिक स्टिमुलेशन का उपयोग करते हैं।",
        icon: <Shield size={24} />,
      },
      {
        title: "मूल कारण का सटीक निदान",
        desc: "शरीर के आंतरिक तनाव ब्लॉक को खोजने के लिए हम उन्नत बायो-मैग्नेटिक उपकरणों का उपयोग करते हैं।",
        icon: <UserCheck size={24} />,
      },
      {
        title: "समग्र चिकित्सा विज्ञान",
        desc: "मांसपेशियों के भौतिक दर्द को दूर करने के साथ-साथ हम सात चक्रों और प्राण प्रवाह स्तरों पर भी हीलिंग करते हैं।",
        icon: <Heart size={24} />,
      },
    ],
  };

  const currentPerks = perks[language] || perks["en"];

  if (loading) {
    return (
      <div
        id="about-loader"
        className="container text-center section-padding"
        style={{ marginTop: "120px" }}>
        <div className="spinner-border text-success" role="status"></div>
        <p className="mt-3 text-muted">{t("loading_data")}</p>
      </div>
    );
  }

  return (
    <div
      id="about-view-container"
      className="about-container"
      style={{ marginTop: "75px" }}>
      {/* 1. HERO HEADER */}
      <section
        id="about-hero-header"
        className="premium-hero-header"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1600&auto=format&fit=crop')",
        }}>
        <div className="container-lg text-center">
          <span className="premium-hero-subtitle">
            {language === "en"
              ? "Learn Our Journey & Vision"
              : "हमारा इतिहास और उद्देश्य"}
          </span>
          <h1 className="premium-hero-title">{t("about")}</h1>
          <p className="premium-hero-description">
            {language === "en"
              ? "Discover our journey of clinical expertise, spiritual certifications, and professional alternative medical sanctuary in Tanakpur."
              : "टनकपुर में नैदानिक विशेषज्ञता, आध्यात्मिक प्रमाणपत्रों और समृद्ध प्राकृतिक चिकित्सालय की हमारी यात्रा।"}
          </p>
        </div>
      </section>

      {/* 2. CLINICAL LEADER DETAILED PROFILE (MULTIPLE DOCTORS IN ABOUT PAGE) */}
      {doctors.length > 0 && (
        <section id="dr-profile-detailed" className="section-padding bg-white">
          <div className="container-lg">
            <div className="text-center mb-5" data-aos="fade-up">
              <span className="section-tag">{t("dr_sections_title")}</span>
              <h2 className="section-title mb-2">
                {language === "en"
                  ? "Meet Our Professional Healthcare Practitioners"
                  : "हमारे प्रतिष्ठित प्राकृतिक स्वास्थ्य चिकित्सक"}
              </h2>
            </div>

            {doctors.map((doc, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={doc.id || idx}
                  className="row g-5 align-items-center mb-5 pb-5 border-bottom border-light">
                  <div
                    className={`col-12 col-lg-5 ${isEven ? "order-lg-1" : "order-lg-2"}`}
                    data-aos="fade-right">
                    <div className="position-relative">
                      <img
                        src={
                          doc.image ||
                          "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop"
                        }
                        alt={doc.name}
                        className="dr-profile-img img-fluid rounded-4 shadow-lg-soft w-100"
                        style={{
                          width: "100%",
                          maxHeight: "440px",
                          objectFit: "cover",
                          border: "8px solid #ffffff",
                          boxShadow: "0 15px 35px rgba(0,0,0,0.06)",
                        }}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src =
                            "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop";
                        }}
                      />
                      <div
                        className="position-absolute bottom-0 start-0 m-3 px-3 py-2 text-white rounded-3 shadow-lg small fw-bold d-flex align-items-center gap-2"
                        style={{
                          backgroundColor: "rgba(27, 67, 50, 0.95)",
                          backdropFilter: "blur(4px)",
                        }}>
                        <UserCheck
                          size={16}
                          className="text-success"
                          style={{ color: "#D8F3DC" }}
                        />
                        <span>
                          {language === "en"
                            ? "Verified Specialist"
                            : "सत्यापित विशेषज्ञ"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div
                    className={`col-12 col-lg-7 ${isEven ? "order-lg-2" : "order-lg-1"}`}
                    data-aos="fade-left">
                    <div
                      className="bg-light bg-opacity-50 p-4 p-md-5 rounded-4 border border-light"
                      style={{
                        borderLeft: "6px solid var(--holistica-medium-green)",
                      }}>
                      <h3
                        className="fw-bold mb-1 text-dark"
                        style={{ fontSize: "2.2rem" }}>
                        {doc.name}
                      </h3>
                      <h6
                        className="text-success fw-bold mb-3 d-flex align-items-center gap-2"
                        style={{ color: "#2D6A4F" }}>
                        <Award size={18} /> {doc.title}
                      </h6>
                      <div className="mb-4 d-flex flex-wrap gap-2">
                        <span
                          className="badge p-2 bg-white text-secondary rounded shadow-sm"
                          style={{ border: "1px solid rgba(0,0,0,0.04)" }}>
                          🎓 {doc.qualification}
                        </span>
                        <span
                          className="badge p-2 bg-white text-success fw-bold rounded shadow-sm"
                          style={{
                            color: "#2D6A4F",
                            border: "1px solid rgba(45,106,79,0.1)",
                          }}>
                          ⚡ {doc.experience}
                        </span>
                      </div>
                      <p
                        className="text-secondary lh-lg mb-4"
                        style={{ fontSize: "0.98rem", textAlign: "justify" }}>
                        {doc.description}
                      </p>

                      {/* Specific Clinician Core Values */}
                      <div className="row g-3 pt-3 border-top border-light">
                        <div className="col-6">
                          <div className="d-flex align-items-center gap-2">
                            <div
                              className="rounded-circle p-2 bg-success bg-opacity-10 text-success"
                              style={{ color: "#2D6A4F" }}>
                              <Award size={18} />
                            </div>
                            <span className="text-dark small fw-bold">
                              {language === "en"
                                ? "Certified Reiki Healer"
                                : "प्रमाणित रेकी हीलर"}
                            </span>
                          </div>
                        </div>
                        <div className="col-6">
                          <div className="d-flex align-items-center gap-2">
                            <div
                              className="rounded-circle p-2 bg-success bg-opacity-10 text-success"
                              style={{ color: "#2D6A4F" }}>
                              <Heart size={18} />
                            </div>
                            <span className="text-dark small fw-bold">
                              {language === "en"
                                ? "Root Pain Diagnosis"
                                : "दर्द मूल कारण सटीक निदान"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. PRACTITIONERS PATH TIMELINE */}
      <section
        id="practitioners-timeline"
        className="timeline-section bg-light py-5">
        <div className="container-lg">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-tag">Historical Experience</span>
            <h2 className="fw-bold text-dark">
              {language === "en"
                ? "Chronicles of Spiritual Healer"
                : "चिकित्सक की विकास गाथा"}
            </h2>
            <p className="text-muted small">
              Tracking the medical certifications, Reiki Grandmaster keys, and
              center founding stages.
            </p>
          </div>

          <div className="position-relative">
            <div className="timeline-line"></div>

            {currentTimeline.map((item, index) => (
              <div key={index} className="timeline-item" data-aos="fade-up">
                <div className="timeline-badge"></div>
                <div className="timeline-content">
                  <span className="timeline-year">{item.year}</span>
                  <h5 className="fw-bold text-dark mb-2">{item.title}</h5>
                  <p className="text-secondary small mb-0 lh-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE CORE SANCTUARY PERKS */}
      <section id="why-choose-us-grid" className="section-padding bg-white">
        <div className="container-lg">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-tag">{t("why_choose_us")}</span>
            <h2 className="section-title mb-2">{t("benefits_title")}</h2>
          </div>

          <div className="row g-4">
            {currentPerks.map((perk, index) => (
              <div
                key={index}
                className="col-12 col-md-4 text-center p-3"
                data-aos="zoom-in"
                data-aos-delay={index * 150}>
                <div
                  className="border border-light rounded-4 p-4 h-100 shadow-sm-soft transition-all home-hover-pill"
                  style={{ backgroundColor: "#FCFCFC" }}>
                  <div
                    className="text-success p-3 rounded-circle d-inline-block bg-success bg-opacity-10 mb-3"
                    style={{ color: "#2D6A4F" }}>
                    {perk.icon}
                  </div>
                  <h4
                    className="fw-bold text-dark mb-3 small text-uppercase"
                    style={{ letterSpacing: "0.05em" }}>
                    {perk.title}
                  </h4>
                  <p className="text-muted small mb-0 lh-lg">{perk.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick confirmation */}
          <div
            className="bg-success text-white p-4 rounded-4 mt-5 text-center shadow-sm"
            style={{ backgroundColor: "#1B4332" }}
            data-aos="fade-up">
            <p
              className="fw-semibold mb-0 small text-uppercase"
              style={{ letterSpacing: "0.05em" }}>
              Join the 2,500+ Fully Regenerated Patients in Uttarakhand
            </p>
            <Link
              to="/contact"
              className="btn btn-sm btn-light text-success rounded-pill px-4 fw-bold mt-3 text-decoration-none">
              Book Appointment Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
