import React, { createContext, useContext, useState, useEffect } from "react";

const translations = {
  en: {
    brand_name: "HOLISTICA Wellness Center",
    tagline: "Natural Healing • Safe Therapy • Drug-Free Life",
    logo_sub: "ACUPRESSURE & WELLNESS THERAPY CENTER",
    home: "Home",
    about: "About Us",
    services: "Services",
    gallery: "Gallery",
    social: "Social Videos",
    contact: "Contact",
    book_now: "Book Appointment",
    book_session: "Request Scheduled Session",
    select_language: "Language",
    dr_sections_title: "Meet Our Spiritual Healing Pioneer",
    quick_links: "Quick Links",
    hours_title: "Business Hours",
    phone_title: "Call for Appointment",
    location_title: "Our Holistic Sanctuary",
    footer_text: "Restoring physiological alignment, muscular comfort, and peaceful vital flow naturally without drugs.",
    all_rights_reserved: "All Rights Reserved. Holistica Wellness Center, Tanakpur.",
    read_more: "Read More Detailed Profile",
    why_choose_us: "Why Choose Our Healing Sanctuary?",
    benefits_title: "Somatic & Spiritual Healing Benefits",
    testimonials_title: "What Our Blessed Patients Say",
    gallery_preview_title: "Glimpses of Holistic Regeneration",
    social_preview_title: "Therapeutic Education & Social Guides",
    view_all_gallery: "View Full Healing Gallery",
    view_all_videos: "View Full Interactive Library",
    cta_banner_title: "Ready to Awaken Your Body's Self-Healing Powers?",
    cta_banner_sub: "Connect with Dr. Dharmnath Kumar today to receive personalized drug-free treatment for chronic physical pain, anxiety, and alignments.",
    contact_btn: "Get in Touch",
    loading_data: "Evaluating health parameters and fetching dynamic clinic content...",
    retry: "Retry Database Sync",
    error_carrying: "A minor interference block occurred while communicating with the server.",
    name_label: "Your Name",
    phone_label: "WhatsApp / Phone Number",
    email_label: "Email Address (Optional)",
    message_label: "Brief Describe Your Pain or Disease Details",
    select_service_label: "Select Service / Disease Category",
    submit_form: "Send Appointment Request",
    form_success: "Booking transmitted successfully!",
    all_services: "All Treatments",
    classical_therapies: "Ancient Healing therapies",
    modern_machines: "Technological stimulators",
    chakra_balance_title: "Seven Chakra Aura Harmonizer",
    filter_all: "All Images",
    filter_therapy: "Therapies",
    filter_machines: "Advanced Machines",
    filter_center: "Healing Center",
  },
  hi: {
    brand_name: "हॉलिस्टिका वेलनेस सेंटर",
    tagline: "प्राकृतिक चिकित्सा • सुरक्षित उपचार • बिना दवा जीवन",
    logo_sub: "एक्यूप्रेशर और वेलनेस थेरेपी सेंटर",
    home: "मुख्य पृष्ठ",
    about: "हमारे बारे में",
    services: "चिकित्सा सेवाएं",
    gallery: "गैलरी",
    social: "सोशल वीडियो",
    contact: "संपर्क करें",
    book_now: "अपॉइंटमेंट बुक करें",
    book_session: "नियत सत्र का अनुरोध करें",
    select_language: "भाषा",
    dr_sections_title: "हमारे आध्यात्मिक चिकित्सा मार्गदर्शक",
    quick_links: "त्वरित लिंक्स",
    hours_title: "चिकित्सा का समय",
    phone_title: "अपॉइंटमेंट के लिए फोन करें",
    location_title: "हमारा चिकित्सा केंद्र",
    footer_text: "बिना दवाओं के प्राकृतिक रूप से शारीरिक संरेखण, मांसपेशियों के आराम और शांतिपूर्ण प्राण प्रवाह को सुचारू करना।",
    all_rights_reserved: "सर्वाधिकार सुरक्षित। हॉलिस्टिका वेलनेस सेंटर, टनकपुर।",
    read_more: "विस्तृत प्रोफ़ाइल पढ़ें",
    why_choose_us: "हमारे चिकित्सा केंद्र को क्यों चुनें?",
    benefits_title: "शारीरिक और आध्यात्मिक चिकित्सा के लाभ",
    testimonials_title: "हमारे धन्य रोगियों के अनुभव",
    gallery_preview_title: "समग्र स्वास्थ्य कायाकल्प की झलकियां",
    social_preview_title: "चिकित्सीय शिक्षा और सोशल गाइड वीडियोस",
    view_all_gallery: "पूरी गैलरी देखें",
    view_all_videos: "वीडियो लाइब्रेरी देखें",
    cta_banner_title: "क्या आप अपने शरीर की प्राकृतिक आत्म-चिकित्सा शक्ति को जगाने के लिए तैयार हैं?",
    cta_banner_sub: "पुराने शारीरिक दर्द, चिंता और शारीरिक असंतुलन के व्यक्तिगत, बिना दवा के उपचार के लिए आज ही डॉ. धर्मनाथ कुमार से संपर्क करें।",
    contact_btn: "संपर्क स्थापित करें",
    loading_data: "स्वास्थ्य मापदंडों का मूल्यांकन और क्लिनिक डेटा लोड किया जा रहा है...",
    retry: "डेटा पुन: लोड करें",
    error_carrying: "सर्वर से क्लिनिक डेटा प्राप्त करने में थोड़ी रुकावट आई है।",
    name_label: "आपका नाम",
    phone_label: "व्हाट्सएप / फोन नंबर",
    email_label: "ईमेल आईडी (वैकल्पिक)",
    message_label: "अपनी बीमारी या शारीरिक दर्द का विवरण संक्षेप में लिखें",
    select_service_label: "सेवा / रोग की श्रेणी चुनें",
    submit_form: "अपॉइंटमेंट अनुरोध भेजें",
    form_success: "अपॉइंटमेंट अनुरोध सफलतापूर्वक भेज दिया गया!",
    all_services: "सभी उपचार",
    classical_therapies: "प्राचीन हीलिंग पद्धतियां",
    modern_machines: "आधुनिक इलेक्ट्रॉनिक तकनीक",
    chakra_balance_title: "सप्त चक्र आभा संतुलन विज्ञान",
    filter_all: "सभी चित्र",
    filter_therapy: "चिकित्सा पद्धतियां",
    filter_machines: "आधुनिक मशीनें",
    filter_center: "वेलनेस सेंटर",
  }
};

const LanguageContext = createContext(undefined);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    const saved = localStorage.getItem("holistica_lang");
    return (saved === "en" || saved === "hi") ? saved : "en";
  });

  const setLanguage = (lang) => {
    setLanguageState(lang);
    localStorage.setItem("holistica_lang", lang);
  };

  const t = (key) => {
    return translations[language][key] || translations["en"][key] || key;
  };

  useEffect(() => {
    document.title = language === "en" ? "HOLISTICA Wellness Center" : "हॉलिस्टिका वेलनेस सेंटर";
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
