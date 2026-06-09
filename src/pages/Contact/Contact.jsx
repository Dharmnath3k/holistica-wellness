import React, { useState, useEffect } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { contactService } from "../../services/contactService";
import { Phone, Mail, MapPin, Clock, MessageSquare, ShieldAlert, CheckCircle2 } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Contact.css";

export default function Contact() {
  const { language, t } = useLanguage();
  const [contactInfo, setContactInfo] = useState(null);
  
  // Interactive Form States
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    service: ""
  });

  const [formLoading, setFormLoading] = useState(false);
  const [formSuccessMsg, setFormSuccessMsg] = useState("");
  const [formErrorMsg, setFormErrorMsg] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchContactData = async () => {
    try {
      setLoading(true);
      const res = await contactService.getContactData();
      setContactInfo(res);
    } catch (err) {
      console.error("Error loaded contact particulars:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContactData();
  }, []);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // Form input capture
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Form Submission
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormSuccessMsg("");
    setFormErrorMsg("");

    if (!formData.name || !formData.phone) {
      setFormErrorMsg(language === "en" ? "Name and WhatsApp/Phone number is required." : "आपका नाम और व्हाट्सएप नंबर डालना अनिवार्य है।");
      setFormLoading(false);
      return;
    }

    try {
      const response = await contactService.submitAppointment(formData);
      if (response.success) {
        setFormSuccessMsg(response.message[language] || response.message["en"]);
        setFormData({
          name: "",
          phone: "",
          email: "",
          message: "",
          service: ""
        });
      } else {
        setFormErrorMsg(language === "en" ? "An error happened, please try again." : "कोई समस्या आई, कृपया पुनः प्रयास करें।");
      }
    } catch (err) {
      console.error("Error booking session:", err);
      setFormErrorMsg(language === "en" ? "Server contact block. Please pull numbers directly." : "सर्वर कनेक्टिविटी ब्लॉक। कृपया हमारे नंबरों पर सीधा संपर्क करें।");
    } finally {
      setFormLoading(false);
    }
  };

  if (loading) {
    return (
      <div id="contact-loader" className="container text-center section-padding" style={{ marginTop: "120px" }}>
        <div className="spinner-border text-success" role="status"></div>
        <p className="mt-3 text-muted">{t("loading_data")}</p>
      </div>
    );
  }

  // Pre-compiled list of therapies for dropdown list representation
  const dropdownServices = {
    en: [
      "Acupressure Medical Consultation",
      "Reiki Chakra Aura Scan",
      "Auricular Ear Stimulation Therapy",
      "Ayurvedic Marma Joint Massage",
      "Blood Circulation Massager (BCM) Session",
      "Electro Acupuncture / Stress Blockage Release"
    ],
    hi: [
      "एक्यूप्रेशर चिकित्सक परामर्श",
      "रेकी चक्र आभा रिफ्लेक्स स्कैन",
      "ओरिकुलर कान उत्तेजना थेरेपी",
      "आयुर्वेदिक मरम संधिशोध मालिश",
      "रक्त परिसंचरण मसाजर (BCM) सत्र",
      "इलेक्ट्रो एक्यूपंक्चर / तीव्र तंत्रिका चिकित्सा"
    ]
  };

  const servicesList = dropdownServices[language] || dropdownServices["en"];

  // Prefilled direct WhatsApp linkage message
  const prefilledWhatsappMsg = encodeURIComponent(
    language === "en"
      ? "Hello Dr. Dharmnath Kumar, I would like to book a holistic consultation session at Holistica Wellness Center Tanakpur."
      : "नमस्ते डॉ. धर्मनाथ कुमार, मैं हॉलिस्टिका वेलनेस सेंटर टनकपुर में अपॉइंटमेंट परामर्श सत्र बुक करना चाहता हूँ।"
  );

  return (
    <div id="contact-view-container" className="contact-container" style={{ marginTop: "75px" }}>
      
      {/* 1. SECTION HERO HEADER */}
      <section 
        id="contact-hero-header" 
        className="premium-hero-header" 
        style={{ backgroundImage: "url('/images/photo-1506126613408-eca07ce68773.jpg')" }}
      >
        <div className="container-lg text-center">
          <span className="premium-hero-subtitle">
            {language === "en" ? "Reach Our Clinicians" : "हमारे चिकित्सकों से संपर्क करें"}
          </span>
          <h1 className="premium-hero-title">{t("contact")}</h1>
          <p className="premium-hero-description">
            {language === "en"
              ? "Schedule your non-invasive diagnostic scanning sessions, therapeutic treatments, or seek guidance directly."
              : "गैर-आक्रामक डायग्नोस्टिक स्कैनिंग सत्र, प्राकृतिक मर्म चिकित्सा उपचार निर्धारित करें या सीधे सलाह प्राप्त करें।"
            }
          </p>
        </div>
      </section>

      {/* 2. DUAL-ROW FORM AND CONTACT DETAILS */}
      <section id="contact-central-interaction" className="py-5 bg-white">
        <div className="container-lg">
          <div className="row g-5">
            
            {/* Column Left: Booking Form Cards */}
            <div className="col-12 col-lg-7" data-aos="fade-right">
              <div className="contact-form-card">
                <span className="section-tag">{t("book_session")}</span>
                <h3 className="fw-bold text-dark mb-4">{t("contact_btn")}</h3>

                {/* Success alert message block */}
                {formSuccessMsg && (
                  <div className="alert alert-success d-flex align-items-start gap-2 rounded-3 animate-pulse-widget" role="alert">
                    <CheckCircle2 size={24} className="flex-shrink-0 text-success mt-1" />
                    <div>
                      <h6 className="fw-bold mb-1">{t("form_success")}</h6>
                      <p className="mb-0 small">{formSuccessMsg}</p>
                    </div>
                  </div>
                )}

                {/* Error alert message block */}
                {formErrorMsg && (
                  <div className="alert alert-danger d-flex align-items-start gap-2 rounded-3" role="alert">
                    <ShieldAlert size={24} className="flex-shrink-0 text-danger mt-1" />
                    <p className="mb-0 small">{formErrorMsg}</p>
                  </div>
                )}

                <form onSubmit={handleFormSubmit} className="d-flex flex-column gap-3">
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label htmlFor="form-name-input" className="form-label text-muted small fw-bold">{t("name_label")} *</label>
                      <input
                        id="form-name-input"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="form-control-premium"
                        placeholder="e.g. Ramesh Chandra"
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label htmlFor="form-phone-input" className="form-label text-muted small fw-bold">{t("phone_label")} *</label>
                      <input
                        id="form-phone-input"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="form-control-premium"
                        placeholder="e.g. +91 8865091102"
                        required
                      />
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label htmlFor="form-email-input" className="form-label text-muted small fw-bold">{t("email_label")}</label>
                      <input
                        id="form-email-input"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="form-control-premium"
                        placeholder="e.g. ramesh@gmail.com"
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label htmlFor="form-service-select" className="form-label text-muted small fw-bold">{t("select_service_label")}</label>
                      <select
                        id="form-service-select"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="form-control-premium"
                      >
                        <option value="">{language === "en" ? "-- Choose Service Category --" : "-- बीमारी या सेवा चुनें --"}</option>
                        {servicesList.map((srv, idx) => (
                          <option key={idx} value={srv}>{srv}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="form-msg-textarea" className="form-label text-muted small fw-bold">{t("message_label")}</label>
                    <textarea
                      id="form-msg-textarea"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="form-control-premium"
                      placeholder={language === "en" ? "e.g. Back spine blockage issues, cervical neck strains, joint stiffness..." : "जैसे रीढ़ की हड्डी का दर्द, गर्दन का दर्द, जोड़ों की जकड़न..."}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-success rounded-pill py-3 fw-bold mt-2"
                    style={{ backgroundColor: "#2D6A4F", border: "none" }}
                    disabled={formLoading}
                  >
                    {formLoading ? "Sending Reservation Requests..." : t("submit_form")}
                  </button>
                </form>

              </div>
            </div>

            {/* Column Right: Informational blocks */}
            <div className="col-12 col-lg-5" data-aos="fade-left">
              <div className="contact-info-block">
                
                <div className="d-flex flex-column gap-4">
                  {/* Location Address */}
                  <div className="d-flex align-items-start gap-3">
                    <div className="contact-icon-ring">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h6 className="fw-bold text-success text-uppercase small mb-1" style={{ color: "#2D6A4F" }}>{t("location_title")}</h6>
                      <p className="text-secondary small mb-0 lh-relaxed">
                        {contactInfo?.address[language] || contactInfo?.address["en"]}
                      </p>
                    </div>
                  </div>

                  {/* Business Hours Details */}
                  <div className="d-flex align-items-start gap-3">
                    <div className="contact-icon-ring">
                      <Clock size={20} />
                    </div>
                    <div>
                      <h6 className="fw-bold text-success text-uppercase small mb-1" style={{ color: "#2D6A4F" }}>{t("hours_title")}</h6>
                      <p className="text-secondary small mb-0 lh-relaxed">
                        {contactInfo?.businessHours[language] || contactInfo?.businessHours["en"]}
                      </p>
                    </div>
                  </div>

                  {/* Physical dials */}
                  <div className="d-flex align-items-start gap-3">
                    <div className="contact-icon-ring">
                      <Phone size={20} />
                    </div>
                    <div>
                      <h6 className="fw-bold text-success text-uppercase small mb-1" style={{ color: "#2D6A4F" }}>{t("phone_title")}</h6>
                      <p className="text-secondary small mb-0 lh-relaxed fw-bold">
                        📞 +91 {contactInfo?.phone1} <br />
                        📞 +91 {contactInfo?.phone2}
                      </p>
                    </div>
                  </div>

                  {/* Mailbox details */}
                  <div className="d-flex align-items-start gap-3">
                    <div className="contact-icon-ring">
                      <Mail size={20} />
                    </div>
                    <div>
                      <h6 className="fw-bold text-success text-uppercase small mb-1" style={{ color: "#2D6A4F" }}>E-Mail Inbox</h6>
                      <p className="text-secondary small mb-0 font-monospace">
                        info@holisticawellness.com
                      </p>
                    </div>
                  </div>
                </div>

                {/* Instant booking guidelines */}
                <div className="border border-success border-opacity-25 rounded-3 p-3 bg-white mt-4">
                  <span className="fw-bold text-success small d-block mb-1">💡 Walk-In Guidelines:</span>
                  <span className="text-muted small">No dynamic queues required. Patients are evaluated recursively and slotted dynamically on check-ins.</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. DYNAMIC GOOGLE MAP IFRAME INTEGRATION */}
      <section id="clinic-location-map" className="pb-5 bg-white">
        <div className="container-lg" data-aos="zoom-in">
          <div className="google-map-wrapper">
            <iframe
              title="Holistica Wellness Sanctuary Google Maps Map"
              src={contactInfo?.googleMapIframe || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.4312683935296!2d80.1170044!3d29.0712711!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a0faee01e40a05%3A0xc3bad4f964047702!2sTanakpur%2C%20Uttarakhand%20262309!5e0!3m2!1sen!2sin!4v1717900000000"}
              allowFullScreen=""
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 5. FLOATING WHATSAPP CALL TO ACTION WIDGET */}
      <a
        id="floating-whatsapp-widget"
        href={`https://wa.me/918865091102?text=${prefilledWhatsappMsg}`}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float-widget"
        title="Direct Chat on WhatsApp"
      >
        <MessageSquare size={28} />
      </a>

    </div>
  );
}
