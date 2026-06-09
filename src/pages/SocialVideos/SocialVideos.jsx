import React, { useState, useEffect } from "react";
import { useLanguage } from "../../context/LanguageContext";
import {
  Youtube,
  Facebook,
  Instagram,
  Share2,
  Heart,
  Play,
  Radio,
  X,
  Camera,
  MessageCircle,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./SocialVideos.css";

// 1. Core localized mock video list matching user image
const initialVideos = [
  {
    id: 1,
    platform: "youtube",
    videoUrl: "https://www.youtube.com/embed/S_8q-5N3vV0",
    length: "11:45",
    titleEn:
      "Complete Marma Therapy & Spine Alignment Session Live in Tanakpur Clinic",
    titleHi: "टनकपुर क्लिनिक में पूर्ण मर्म चिकित्सा और रीढ़ संरेखण जीवंत सत्र",
    descEn:
      "Watch a complete live session of spinal Marma stimulation and cervical decompression therapy.",
    descHi:
      "रीढ़ की मर्म उत्तेजना और सरवाइकल डिकंप्रेशन थेरेपी का एक संपूर्ण लाइव सत्र देखें।",
    viewsEn: "18.5K views · May 28, 2026",
    viewsHi: "18.5K दृश्य · 28 मई, 2026",
    image: "/images/photo-1518495973542-4542c06a5843.jpg",
    likes: 342,
    likedByUser: false,
  },
  {
    id: 2,
    platform: "instagram",
    videoUrl: "https://www.instagram.com/p/C-X-9_YSkfB/embed",
    length: "1:12",
    titleEn: "Auricular Ear Seed Therapy — Pain Relief Demo",
    titleHi: "ऑलिक्युलर ईयर सीड थेरेपी — दर्द निवारण मार्गदर्शिका",
    descEn:
      "How auricular seeds are placed on ear reflex points to cure migraine and insomnia.",
    descHi:
      "माइग्रेन और अनिद्रा के उपचार के लिए कान के रिफ्लेक्स बिंदुओं पर ऑरिक्युलर बीज कैसे स्थापित किए जाते हैं।",
    viewsEn: "22K views · May 15, 2026",
    viewsHi: "22K दृश्य · 15 मई, 2026",
    image: "/images/photo-1544367567-0f2fcb009e0b.jpg",
    likes: 512,
    likedByUser: false,
  },
  {
    id: 3,
    platform: "facebook",
    videoUrl: "https://www.youtube.com/embed/S_8q-5N3vV0", // Safe high-fidelity iframe presentation
    length: "4:30",
    titleEn: "BCM Machine Fat Burn Therapy — Live Demonstration",
    titleHi: "बीसीएम मशीन फैट बर्न थेरेपी — प्रत्यक्ष प्रदर्शन",
    descEn:
      "Experience the BCM vortex massager improving blood circulation and burning visceral fat.",
    descHi:
      "रक्त प्रवाह को बेहतर बनाकर एवं आंतरिक वसा कम करने वाले बीसीएम चक्रवात फुट उत्तेजक का प्रदर्शन।",
    viewsEn: "15K views · May 01, 2026",
    viewsHi: "15K दृश्य · 01 मई, 2026",
    image: "/images/photo-1600334089648-b0d9d3028eb2.jpg",
    likes: 219,
    likedByUser: false,
  },
  {
    id: 4,
    platform: "youtube",
    videoUrl: "https://www.youtube.com/embed/S_8q-5N3vV0",
    length: "9:20",
    titleEn: "Reiki 7 Chakra Healing Session — Stress & Insomnia Relief",
    titleHi: "रेकी 7 चक्र हीलिंग सत्र — तनाव और अनिद्रा से राहत",
    descEn:
      "A guided Reiki 7-chakra balance session healing anxiety, insomnia and emotional fatigue.",
    descHi:
      "एक निर्देशित रेकी 7-चक्र संतुलन चिकित्सा जो चिंता, रात को नींद न आना और मानसिक थकान दूर करती है।",
    viewsEn: "11K views · Apr 18, 2026",
    viewsHi: "11K दृश्य · 18 अप्रैल, 2026",
    image: "/images/photo-1512290923902-8a9f81dc236c.jpg",
    likes: 421,
    likedByUser: false,
  },
  {
    id: 5,
    platform: "instagram",
    videoUrl: "https://www.instagram.com/p/C-X-9_YSkfB/embed",
    length: "0:59",
    titleEn: "Shoulder & Neck Decompression — Yogic Stretching Demo",
    titleHi: "कंधे और गर्दन का संपीड़न — योगिक मर्म खिंचाव",
    descEn:
      "Relieve shoulder stress, neck stiffness and hand numbness with precise muscular therapy postures.",
    descHi:
      "सटीक मांसपेशियों को आराम देकर कंधे का दर्द, रीढ़ संकुचन और हाथ के सुन्नपन से पूर्ण राहत पाएं।",
    viewsEn: "42K views · Apr 05, 2026",
    viewsHi: "42K दृश्य · 05 अप्रैल, 2026",
    image: "/images/photo-1545205597-3d9d02c29597.jpg",
    likes: 874,
    likedByUser: false,
  },
  {
    id: 6,
    platform: "facebook",
    videoUrl: "https://www.youtube.com/embed/S_8q-5N3vV0",
    length: "6:50",
    titleEn:
      "Detoxifying Bodily Toxins with Lymphatic Drainage & Traditional Lepa",
    titleHi: "लसीका जल निकासी और औषधीय हर्बल संपीड़न विधि",
    descEn:
      "A complete visual log showing the application of medicinal Himalayan mud and therapeutic oil friction.",
    descHi:
      "औषधीय हिमालयी जड़ी-बूटी लेप एवं शारीरिक दर्द निवारक मालिश तकनीक का पूर्ण प्रत्यक्ष प्रदर्शन।",
    viewsEn: "9.2K views · Mar 19, 2026",
    viewsHi: "9.2K दृश्य · 19 मार्च, 2026",
    image: "/images/photo-1506126613408-eca07ce68773.jpg",
    likes: 189,
    likedByUser: false,
  },
];

// 2. Localized mock Instagram feed assets
const instagramFeedItems = [
  {
    id: 1,
    image: "/images/photo-1519823551278-64ac92734fb1.jpg",
    captionEn:
      "Our peaceful reception and aura-aligned healing room waiting for your recovery path in Tanakpur, Uttarakhand. 🌿",
    captionHi:
      "टनकपुर, उत्तराखंड में आपकी स्वास्थ्य समृद्धि की प्रतीक्षा करता हमारा शांत प्राकृतिक चिकित्सालय। 🌿",
    likes: 245,
    dateEn: "2 days ago",
    dateHi: "२ दिन पहले",
  },
  {
    id: 2,
    image: "/images/photo-1540555700478-4be289fbecef.jpg",
    captionEn:
      "Ancient wisdom paired with advanced electro diagnostics. Tailored alternative remedies direct to the root cause of systemic distress. ⚡",
    captionHi:
      "आधुनिक इलेक्ट्रॉनिक जांच के साथ प्राचीन पारंपरिक ज्ञान। आपके रोगों के मूल कारणों का सटीक उपचार। ⚡",
    likes: 310,
    dateEn: "4 days ago",
    dateHi: "४ दिन पहले",
  },
  {
    id: 3,
    image: "/images/photo-1581091226825-a6a2a5aee158.jpg",
    captionEn:
      "Checking neural pathways using safe non-invasive electro diagnostics hand acupuncture. Precise tracking for quick relief. 🔍",
    captionHi:
      "सुरक्षित और दर्दरहित विद्युत जांच पद्धति द्वारा नसों के ब्लॉकेज का परीक्षण। शीघ्र दर्द निवारण के लिए उत्तम जांच। 🔍",
    likes: 412,
    dateEn: "1 week ago",
    dateHi: "१ सप्ताह पहले",
  },
  {
    id: 4,
    image: "/images/photo-1706795033735-823bb5fde87b.jpg",
    captionEn:
      "Holistic hand reflexology and Marma map points. Simple home practices to promote digestion and heart energy. ❤️",
    captionHi:
      "हस्त रिफ्लेक्सोलॉजी और मुख्य मर्म बिंदु। पाचन क्रिया और हृदय ऊर्जा को बढ़ाने वाले सरल घरेलू नुस्खे। ❤️",
    likes: 198,
    dateEn: "1 week ago",
    dateHi: "१ सप्ताह पहले",
  },
  {
    id: 5,
    image: "/images/photo-1675159364615-38e1f6b62282.jpg",
    captionEn:
      "Premium Foot Reflexology and blood circulation stimulator machines working on nervous pathways for complete stress-relaxation. 👣",
    captionHi:
      "प्रीमियम फुट रिफ्लेक्सोलॉजी और रक्तचाप संवेग मशीन, जो तनावमुक्ति और मांसपेशियों को पूर्ण आराम प्रदान करती है। 👣",
    likes: 580,
    dateEn: "2 weeks ago",
    dateHi: "२ सप्ताह पहले",
  },
  {
    id: 6,
    image:
      "/images/photo-1596464716127-f2a82984de30?q=80&w=600&auto=format&fit=crop",
    captionEn:
      "Relaxation Bed alignment system. Correcting continuous back stiffness and neck cervical strain organically. 🛏️",
    captionHi:
      "प्राकृतिक आराम संरेखण बेड। रीढ़ की हड्डी की जकड़न और गर्दन के दर्द से राहत पाने की सर्वोत्तम प्रक्रिया। 🛏️",
    likes: 423,
    dateEn: "3 weeks ago",
    dateHi: "३ सप्ताह पहले",
  },
];

export default function SocialVideos() {
  const { language, t } = useLanguage();
  const [videos, setVideos] = useState(initialVideos);
  const [activeFilter, setActiveFilter] = useState("all");

  // Interactive Modal Lightbox states
  const [selectedVideoModal, setSelectedVideoModal] = useState(null);
  const [selectedInstaModal, setSelectedInstaModal] = useState(null);

  // Custom Toast notification states
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const triggerToast = (msgKeyEn, msgKeyHi) => {
    const text = language === "en" ? msgKeyEn : msgKeyHi;
    setToastMessage(text);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  // Like video handler
  const handleLikeVideo = (id, e) => {
    e.stopPropagation();
    setVideos((prev) =>
      prev.map((vid) => {
        if (vid.id === id) {
          const isNowLiked = !vid.likedByUser;
          if (isNowLiked) {
            triggerToast(
              "♥️ Added to your loved playlist!",
              "♥️ आपकी पसंदीदा प्लेलिस्ट में जोड़ा गया!",
            );
          } else {
            triggerToast(
              "💔 Removed from loved playlist",
              "💔 पसंदीदा प्लेलिस्ट से हटाया गया",
            );
          }
          return {
            ...vid,
            likedByUser: isNowLiked,
            likes: isNowLiked ? vid.likes + 1 : vid.likes - 1,
          };
        }
        return vid;
      }),
    );
  };

  // Share item mock toast helper
  const handleShareVideo = (vid, e) => {
    e.stopPropagation();
    const mockUrl = `https://holistica-tanakpur.com/social/watch?v=${vid.id}`;
    navigator.clipboard
      .writeText(mockUrl)
      .then(() => {
        triggerToast(
          "🔗 Sharing link copied to clipboard!",
          "🔗 साझा करने का लिंक क्लिपबोर्ड पर कॉपी हो गया!",
        );
      })
      .catch(() => {
        // fallback if clipboard blocked in iframe
        triggerToast(`Shared: ${vid.titleEn}`, `साझा किया गया: ${vid.titleEn}`);
      });
  };

  // Filter video process
  const filteredVideos =
    activeFilter === "all"
      ? videos
      : videos.filter((v) => v.platform === activeFilter);

  return (
    <div
      id="social-view-container"
      className="social-container pb-5"
      style={{ marginTop: "75px" }}>
      {/* 1. HERO HEADER WITH BACKDROP */}
      <section
        id="social-hero-header"
        className="premium-hero-header"
        style={{
          backgroundImage:
            "url('/images/photo-1518241353330-0f7941c2d9b5.jpg')",
        }}>
        <div className="container-lg text-center">
          <span className="premium-hero-subtitle">
            {language === "en"
              ? "WATCH OUR TREATMENT STREAMS"
              : "हमारे प्राकृतिक उपचार वीडियो देखें"}
          </span>
          <h1 className="premium-hero-title">{t("social")}</h1>
          <p className="premium-hero-description">
            {language === "en"
              ? "WATCH OUR LIVE THERAPY SESSIONS, PATIENT TESTIMONIALS, AND WELLNESS GUIDES."
              : "हमारे जीवंत उपचार सत्र, मरीजों की कहानियां और प्राकृतिक आरोग्यता के मुख्य रहस्य देखें।"}
          </p>
        </div>
      </section>

      {/* 2. LIVE SOCIAL CONTENT BANNER */}
      <div className="container-lg mt-5" data-aos="fade-up">
        <div className="social-alert-banner d-flex align-items-center gap-3 shadow-sm">
          <div className="p-3 bg-success bg-opacity-10 rounded-circle text-success flex-shrink-0 d-flex align-items-center">
            <Radio
              className="animate-pulse"
              size={24}
              style={{ color: "#2d6a4f" }}
            />
          </div>
          <div>
            <h6 className="fw-bold text-dark mb-1">
              {language === "en"
                ? "Live Social Content"
                : "सार्वजनिक सामाजिक फीड"}
            </h6>
            <p className="text-secondary small mb-0">
              {language === "en"
                ? "Direct embedded content from our official social channels."
                : "हमारे मुख्य और सत्यापित सामाजिक चैनलों से सीधे प्रसारित शिक्षण वीडियो।"}
            </p>
          </div>
        </div>
      </div>

      {/* 3. PLATFORMS FILTERS BAR */}
      <div className="container-lg" data-aos="fade-up" data-aos-delay="100">
        <div className="filter-btn-group">
          <button
            id="filter-all-btn"
            className={`filter-pill ${activeFilter === "all" ? "active" : ""}`}
            onClick={() => setActiveFilter("all")}>
            {language === "en" ? "All Platforms" : "सभी प्लेटफार्म"}
          </button>
          <button
            id="filter-youtube-btn"
            className={`filter-pill ${activeFilter === "youtube" ? "active" : ""}`}
            onClick={() => setActiveFilter("youtube")}
            style={{ borderLeft: "3px solid #E53E3E" }}>
            YouTube
          </button>
          <button
            id="filter-insta-btn"
            className={`filter-pill ${activeFilter === "instagram" ? "active" : ""}`}
            onClick={() => setActiveFilter("instagram")}
            style={{ borderLeft: "3px solid #cc2366" }}>
            Instagram
          </button>
          <button
            id="filter-facebook-btn"
            className={`filter-pill ${activeFilter === "facebook" ? "active" : ""}`}
            onClick={() => setActiveFilter("facebook")}
            style={{ borderLeft: "3px solid #3182CE" }}>
            Facebook
          </button>
        </div>
      </div>

      {/* 4. THE 6-GRID PREMIUM VIDEOS */}
      <section id="premium-videos-feed" className="py-2">
        <div className="container-lg">
          <div className="row g-4">
            {filteredVideos.map((vid, index) => (
              <div
                key={vid.id}
                className="col-12 col-md-6 col-lg-4"
                data-aos="fade-up"
                data-aos-delay={index * 100}>
                <div
                  className="premium-social-card"
                  onClick={() => setSelectedVideoModal(vid)}>
                  {/* Thumbnail Cover container */}
                  <div className="video-thumbnail-container">
                    <img
                      src={vid.image}
                      alt={vid.titleEn}
                      className="video-thumbnail-img"
                    />
                    <div className="video-thumbnail-overlay"></div>

                    {/* Platform Badge */}
                    <span className={`badge-platform badge-${vid.platform}`}>
                      {vid.platform}
                    </span>

                    {/* Time Label */}
                    <span className="badge-video-length">{vid.length}</span>

                    {/* Center Glossy Play Button */}
                    <div className="play-btn-circle">
                      <Play
                        className="play-btn-inner-icon text-success fill-success"
                        size={20}
                        style={{ color: "#2d6a4f" }}
                      />
                    </div>
                  </div>

                  {/* Body details */}
                  <div className="social-card-body">
                    <h5 className="social-card-title">
                      {language === "en" ? vid.titleEn : vid.titleHi}
                    </h5>
                    <p className="social-card-text text-secondary">
                      {language === "en" ? vid.descEn : vid.descHi}
                    </p>

                    {/* Divider and stats footer */}
                    <div className="social-card-footer">
                      <span className="social-card-stats fw-semibold">
                        {language === "en" ? vid.viewsEn : vid.viewsHi}
                      </span>

                      {/* Social Interactions */}
                      <div className="card-action-bar">
                        <button
                          className={`btn-card-action ${vid.likedByUser ? "liked text-danger" : ""}`}
                          onClick={(e) => handleLikeVideo(vid.id, e)}
                          title="Like Video">
                          <Heart
                            size={18}
                            fill={vid.likedByUser ? "#e53e3e" : "none"}
                          />
                          <span className="small ms-1 text-muted font-monospace">
                            {vid.likes}
                          </span>
                        </button>
                        <button
                          className="btn-card-action text-secondary"
                          onClick={(e) => handleShareVideo(vid, e)}
                          title="Share Video Link">
                          <Share2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LIVE INSTAGRAM DECORATIVE TILES GRID */}
      <section id="live-instagram-feed-pane" className="py-5 mt-4">
        <div className="container-lg">
          <div className="insta-grid-wrapper shadow-lg-soft">
            <div className="insta-grid-header d-flex justify-content-between align-items-center">
              <h4
                className="fw-bold text-dark d-flex align-items-center gap-2 mb-0"
                style={{ color: "#1b4332" }}>
                <Camera size={24} className="text-success" />
                <span>
                  📷{" "}
                  {language === "en"
                    ? "Live Instagram Feed"
                    : "लाइव इंस्टाग्राम फीड"}
                </span>
              </h4>
              <span className="badge p-2 bg-success bg-opacity-10 text-success rounded-pill px-3 small fw-bold">
                @holistica_wellness
              </span>
            </div>

            <div className="row g-3">
              {instagramFeedItems.map((insta, index) => (
                <div
                  key={insta.id}
                  className="col-6 col-md-4 col-lg-2"
                  data-aos="zoom-in"
                  data-aos-delay={index * 50}>
                  <div
                    className="insta-tile"
                    onClick={() => setSelectedInstaModal(insta)}>
                    <img
                      src={insta.image}
                      alt="Insta"
                      className="insta-tile-img"
                    />
                    <div className="insta-tile-overlay">
                      <Instagram size={22} className="mb-1" />
                      <span className="small font-monospace">
                        ♥️ {insta.likes}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= LIGHTBOX VIDEO MODAL ================= */}
      {selectedVideoModal && (
        <div
          className="premium-lightbox-modal"
          onClick={() => setSelectedVideoModal(null)}>
          <div
            className="lightbox-content-box"
            onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-media">
              <button
                className="lightbox-close-btn"
                onClick={() => setSelectedVideoModal(null)}>
                <X size={20} />
              </button>
              <iframe
                title={selectedVideoModal.titleEn}
                src={selectedVideoModal.videoUrl}
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            </div>
            <div className="lightbox-aside">
              <div className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
                <span
                  className={`badge bg-success bg-opacity-10 text-success text-uppercase fw-bold font-monospace`}
                  style={{ letterSpacing: "0.05em" }}>
                  {selectedVideoModal.platform} Live
                </span>
                <span className="text-muted small d-flex align-items-center gap-1">
                  Verified Stream
                </span>
              </div>
              <h4 className="fw-bold text-dark mb-3">
                {language === "en"
                  ? selectedVideoModal.titleEn
                  : selectedVideoModal.titleHi}
              </h4>
              <p
                className="text-secondary small lh-lg"
                style={{ textAlign: "justify" }}>
                {language === "en"
                  ? selectedVideoModal.descEn
                  : selectedVideoModal.descHi}
              </p>
              <div className="mt-auto pt-3 border-top d-flex align-items-center justify-content-between">
                <div className="small text-muted font-monospace">
                  {language === "en"
                    ? selectedVideoModal.viewsEn
                    : selectedVideoModal.viewsHi}
                </div>
                <div className="d-flex gap-2">
                  <button
                    className={`btn btn-sm ${selectedVideoModal.likedByUser ? "btn-danger" : "btn-outline-secondary"} d-flex align-items-center gap-1 px-3 rounded-pill`}
                    onClick={(e) => handleLikeVideo(selectedVideoModal.id, e)}>
                    <Heart
                      size={14}
                      fill={selectedVideoModal.likedByUser ? "#ffffff" : "none"}
                    />
                    <span>{selectedVideoModal.likes}</span>
                  </button>
                  <button
                    className="btn btn-sm btn-outline-success d-flex align-items-center gap-1 px-3 rounded-pill"
                    onClick={(e) => handleShareVideo(selectedVideoModal, e)}>
                    <Share2 size={14} />
                    <span>{language === "en" ? "Share" : "साझा करें"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= LIGHTBOX INSTAGRAM MODAL ================= */}
      {selectedInstaModal && (
        <div
          className="premium-lightbox-modal"
          onClick={() => setSelectedInstaModal(null)}>
          <div
            className="lightbox-content-box"
            onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-media">
              <button
                className="lightbox-close-btn"
                onClick={() => setSelectedInstaModal(null)}>
                <X size={20} />
              </button>
              <img
                src={selectedInstaModal.image}
                alt="Insta Post"
                className="w-100 h-100"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="lightbox-aside">
              <div className="d-flex align-items-center gap-2 mb-3 pb-2 border-bottom">
                <div
                  className="rounded-circle p-2 bg-success bg-opacity-10 text-success"
                  style={{
                    width: "38px",
                    height: "38px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                  <Instagram size={18} />
                </div>
                <div>
                  <h6 className="fw-bold mb-0 text-dark">holistica_wellness</h6>
                  <span className="text-muted small">
                    {language === "en"
                      ? selectedInstaModal.dateEn
                      : selectedInstaModal.dateHi}
                  </span>
                </div>
              </div>
              <p
                className="text-secondary small lh-lg mb-4"
                style={{ textAlign: "justify" }}>
                {language === "en"
                  ? selectedInstaModal.captionEn
                  : selectedInstaModal.captionHi}
              </p>

              <div className="comment-section bg-light p-3 rounded-3 mb-3 small flex-grow-1 overflow-auto">
                <span className="fw-bold text-success d-flex align-items-center gap-1 mb-2">
                  <MessageCircle size={14} />{" "}
                  {language === "en" ? "Live Discussion" : "चर्चा क्षेत्र"}
                </span>
                <div className="mb-2">
                  <span className="fw-bold text-dark">amit_sharma: </span>
                  <span className="text-muted">
                    {language === "en"
                      ? "Highly recommended therapy, my neck pain is completely gone!"
                      : "अद्भुत उपचार! मेरे गर्दन का पुराना दर्द अब बिल्कुल ठीक है।"}
                  </span>
                </div>
                <div>
                  <span className="fw-bold text-dark">neha_rawat: </span>
                  <span className="text-muted">
                    {language === "en"
                      ? "Best alternative medical center in Tanakpur Uttarakhand."
                      : "टनकपुर क्षेत्र का सर्वोत्तम प्राकृतिक चिकित्सालय।"}
                  </span>
                </div>
              </div>

              <div className="mt-auto d-flex align-items-center justify-content-between pt-3 border-top">
                <span className="small text-muted font-monospace">
                  ♥️ {selectedInstaModal.likes}{" "}
                  {language === "en" ? "likes" : "पसंद"}
                </span>
                <button
                  className="btn btn-sm btn-outline-success rounded-pill px-3"
                  onClick={() => {
                    triggerToast(
                      "📸 Shared feed post!",
                      "📸 फीड पोस्ट साझा किया गया!",
                    );
                  }}>
                  <Share2 size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= FLOATING TOAST NOTIFICATION ================= */}
      {showToast && (
        <div className="custom-social-toast">
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
