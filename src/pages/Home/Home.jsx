import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { homeService } from "../../services/homeService";
import { doctorService } from "../../services/doctorService";
import { servicesService } from "../../services/servicesService";
import { galleryService } from "../../services/galleryService";
import { ArrowRight, Award, ShieldCheck, Zap, Activity, Quote, Heart, Info, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Home.css";

// Dynamic Reflexology datasets for interactive exploration
const handReflexPoints = [
  { 
    id: "brain", 
    nameEn: "Brain & Pituitary Node", 
    nameHi: "मस्तिष्क और पीयूष ग्रंथि", 
    position: { top: "8%", left: "50%" }, 
    locationEn: "Tips of all 5 fingers & thumb", 
    locationHi: "अंगूठे और उंगलियों के अग्रभाग", 
    actionEn: "Press firmly for 20 seconds using opposite thumb", 
    actionHi: "अंगूठे की नोक से गहरा बलपूर्वक २० सेकंड दबाएं", 
    effectEn: "Triggers cerebral oxygen distribution and stabilizes pituitary master secretions.", 
    effectHi: "मस्तिष्क में रक्त संचार बढ़ाकर मेलाटोनिन व एंडोर्फिन स्त्राव को संतुलित करता है।", 
    curesEn: "Chronic migraine, mental fatigue, lack of focus, and sleep latency.", 
    curesHi: "पुराना आधासीसी दर्द, अनिद्रा, दिमागी भारीपन और एकाग्रता की कमी।" 
  },
  { 
    id: "thyroid", 
    nameEn: "Thyroid & Metabolic node", 
    nameHi: "थायराइड एवं चयापचय ग्रंथि", 
    position: { top: "34%", left: "26%" }, 
    locationEn: "Soft muscle valley below the thumb web space", 
    locationHi: "अंगूठे के ठीक नीचे उठा हुआ मुलायम शिखर", 
    actionEn: "Apply slow rotary deep thumb pressure", 
    actionHi: "धीमा वृत्ताकार (गोल-गोल) गहरा दबाव दें", 
    effectEn: "Improves overall cellular metabolism, aids thermal energy regulation.", 
    effectHi: "चयापचय प्रणाली को सक्रिय करता है तथा वजन और ऊर्जा संतुलित रखता है।", 
    curesEn: "Lethargy, chronic fatigue, metabolic blocks, cold extremities.", 
    curesHi: "थकान, सुस्ती, हार्मोन्स संतुलन और थायराइड कष्ट।" 
  },
  { 
    id: "heart", 
    nameEn: "Cardio-respiratory Node", 
    nameHi: "हृदय एवं श्वसन मेरिडियन", 
    position: { top: "45%", left: "55%" }, 
    locationEn: "Upper central palm directly below center fingers", 
    locationHi: "मध्य उंगलियों के नीचे हथेली का ऊपरी उभार", 
    actionEn: "Hold press and release rhythmically matching deep inhalation", 
    actionHi: "गहरी श्वास लेते हुए लयबद्ध तरीके से दबाएं व छोड़ें", 
    effectEn: "Soothes chest tightness, controls sympathetic cardiovascular over-arousal.", 
    effectHi: "छाती की जकड़न दूर करता है और तीव्र हृदय धड़कन को नियंत्रित करता है।", 
    curesEn: "Anxiety chest panic, asthma spasms, shallow breathing rhythms.", 
    curesHi: "घबराहट, सांस फूलना, श्वसन अवरोध और मानसिक बेचैनी।" 
  },
  { 
    id: "spine", 
    nameEn: "Vertebral Channel node", 
    nameHi: "रीढ़ की हड्डी एवं मेरूदंड रेखा", 
    position: { top: "72%", left: "18%" }, 
    locationEn: "Outer margin of the thumb extending down to the inner wrist", 
    locationHi: "अंगूठे के बाहरी किनारे से कलाई के जोड़ तक की हड्डी", 
    actionEn: "Slide other thumb along this bony line with medium sliding pressure", 
    actionHi: "इस बिंदु रेखा पर अंगूठे को ऊपर से नीचे मध्यम घर्षण के साथ सरकाएं", 
    effectEn: "Activates lumbar-cervical motor nerves along seventy thousand nadis paths.", 
    effectHi: "मेरुदंड नाड़ी मार्ग को उत्तेजित करके रीढ़ के तनाव को कम करता है।", 
    curesEn: "Cervical Spondylosis, lower backache, stiff shoulder ligaments.", 
    curesHi: "सर्वाइकल स्पॉन्डिलाइटिस, कमर दर्द और गर्दन की जकड़न।" 
  },
  { 
    id: "digestive", 
    nameEn: "Solar Plexus Gastric center", 
    nameHi: "सौर चक्र एवं जठराग्नि केंद्र", 
    position: { top: "60%", left: "46%" }, 
    locationEn: "Exact anatomical center of the palm curvature", 
    locationHi: "हथेली का ठीक बीचों-बीच का आंतरिक गहरा हिस्सा", 
    actionEn: "Press using a firm deep vibration with your knuckle", 
    actionHi: "अंगूठे या उंगली के जोड़ से गहरा दबाते हुए कंपन प्रदान करें", 
    effectEn: "Harmonizes peristalsis, prevents gastric acid backing up.", 
    effectHi: "पाचन रसों के स्राव को तेज करता है व संचित गैसों को तुरंत मुक्त करता है।", 
    curesEn: "Chronic acidity, bloating, heavy flatulence, stomach muscle spasms.", 
    curesHi: "गैस विकार, कब्ज, पेट में भारीपन, अपच और पेट का दर्द।" 
  }
];

const footReflexPoints = [
  { 
    id: "pituitary", 
    nameEn: "Cerebral Pineal Meridian", 
    nameHi: "मस्तिष्क एवं पीनियल ग्रंथि", 
    position: { top: "8%", left: "50%" }, 
    locationEn: "Center fleshy pad of the big toe", 
    locationHi: "पैर के सबसे बड़े अंगूठे का ठीक मध्य भाग", 
    actionEn: "Firm downward compression using diagnostic hand device", 
    actionHi: "प्रमाणित दबाव उपकरण या हाथ द्वारा सीधा नीचे को दबाएं", 
    effectEn: "Re-calibrates circadian cycle and reduces high mental pressure stresses.", 
    effectHi: "नींद के चक्र को नियमित करने वाले मेलाटोनिन रसायन का संतुलन बनाता है।", 
    curesEn: "Insomnia, stress overload, nervous system hyper-excitability.", 
    curesHi: "गंभीर अनिद्रा, अत्यधिक तनाव और तंत्रिका तंत्र की संवेदनशीलता।" 
  },
  { 
    id: "sciatica", 
    nameEn: "Sciatic & Pelvic branch", 
    nameHi: "साइटिका तंत्रिका एवं रीढ़ नितंब", 
    position: { top: "84%", left: "50%" }, 
    locationEn: "Transverse band across the base of the heel", 
    locationHi: "पैर की एड़ी के मध्य भाग की गोलाई", 
    actionEn: "Knuckle deep rolling strokes across the heel bone edge", 
    actionHi: "एड़ी की हड्डी के ऊपर मुट्ठी बंद कर नीचे से ऊपर रगड़ें", 
    effectEn: "Decompresses root spinal motor branches of the major lower extremities.", 
    effectHi: "साइटिका की बड़ी नस के संपीड़न को कम करके रक्त प्रवाह बढ़ाता है।", 
    curesEn: "Sciatica leg shooting pain, chronic lumbar heel stiffness.", 
    curesHi: "साइटिका का तेज खिंचाव दर्द, एड़ी का दर्द और जांघों की जकड़न।" 
  },
  { 
    id: "liver", 
    nameEn: "Hepatobiliary Flush node", 
    nameHi: "यकृत शुद्धि एवं लीवर केंद्र", 
    position: { top: "44%", left: "28%" }, 
    locationEn: "Middle lateral area on the sole of right foot", 
    locationHi: "दायें पैर के तलवे का मध्य सुदूर दाहिना क्षेत्र", 
    actionEn: "Apply circular pressure with medium strength", 
    actionHi: "मध्यम शक्ति के साथ दक्षिणावर्त (सर्कुलर) दबाव दें", 
    effectEn: "Stimulates structural detoxification process and liver bile activity.", 
    effectHi: "शरीर से दूषित टॉक्सिन्स को बाहर निकालता है व पाचन बढ़ाता है।", 
    curesEn: "Fatigue, liver sluggishness, abdominal heaviness.", 
    curesHi: "शारीरिक कमजोरी, मंद-लीवर कार्यशीलता और पेट का भारीपन।" 
  },
  { 
    id: "eyes", 
    nameEn: "Optic & Sinus Meridian", 
    nameHi: "नेत्र ज्योति एवं साइनस", 
    position: { top: "22%", left: "68%" }, 
    locationEn: "Under the second and third toes of the sole", 
    locationHi: "पैर की दूसरी और तीसरी उंगली के नीचे का हिस्सा", 
    actionEn: "Pinch-press the base of toes firmly using fingers", 
    actionHi: "दोनों उंगलियों से चिमटी की तरह पकड़कर जोर से दबाएं", 
    effectEn: "Directly lowers intraocular pressure and clears blocked micro-sinus paths.", 
    effectHi: "आंखों के तनाव को शांत करता है व साइनस की बंद नलियों को खोलता है।", 
    curesEn: "Facial headache, orbital nerve strain, nasal congestion.", 
    curesHi: "साइनस की जकड़न, सिरदर्द और आँखों पर भारीपन।" 
  },
  { 
    id: "kidneys", 
    nameEn: "Renal Filtration stimulator", 
    nameHi: "वृक्क (गुर्दा) निस्पंदन केंद्र", 
    position: { top: "58%", left: "42%" }, 
    locationEn: "Instep arch center point on the sole", 
    locationHi: "तलवे के अंदरूनी घुमावदार चाप के ठीक बीच का भाग", 
    actionEn: "Hold deep steady static thumb compression counteracting the sole", 
    actionHi: "अंगूठे से तलवे के विरुद्ध गहरा सीधा स्थिर दबाव बनाकर रखें", 
    effectEn: "Activates organic filtration rates and helps clear uric congestion.", 
    effectHi: "किडनी की शुद्धि बढ़ाता है और यूरिक एसिड जमा होने से रोकता है।", 
    curesEn: "Water retention, knee joint edema swelling, toxic blockages.", 
    curesHi: "घुटने और टखनों की सूजन, यूरिक एसिड वृद्धि और जोड़ों के दर्द।" 
  }
];

const brainReflexPoints = [
  { 
    id: "crown", 
    nameEn: "Sahasrara - Crown Gateway", 
    nameHi: "सहस्रार - मस्तिष्क शिखर", 
    position: { top: "12%", left: "50%" }, 
    locationEn: "Apex point at the geometric top center of skull", 
    locationHi: "खोपड़ी का बिल्कुल शीर्ष मध्य बिंदु", 
    actionEn: "Very gentle rotational massage using middle fingers with warm herbal oil", 
    actionHi: "मुलायम दबाव से गोल-गोल उंगली घुमाएँ या तेल से हल्की मालिश करें", 
    effectEn: "Decreases sympathetic nervous system spikes and clears mental static.", 
    effectHi: "उच्च रक्तचाप को रोकता है और मस्तिष्क तरंगों को शांत स्तर पर लाता है।", 
    curesEn: "Hyperstress, mental exhaustion, high arterial pressure anxiety.", 
    curesHi: "ब्रेन बर्नआउट, मानसिक अत्यधिक बोझ और घबराहट।" 
  },
  { 
    id: "thirdeye", 
    nameEn: "Ajna - Third Eye Plexus", 
    nameHi: "आज्ञा चक्र - त्रिनेत्र केंद्र", 
    position: { top: "35%", left: "50%" }, 
    locationEn: "Directly in front, center-line between eyebrows", 
    locationHi: "माथे की बिल्कुल मध्य बिंदु भृकुटी के बीच", 
    actionEn: "Medium continuous pressure with direct thumb placement", 
    actionHi: "अंगूठे को टिकाकर मध्यम निरंतर एकसार दबाव बनाए रखें", 
    effectEn: "Harmonizes melatonin flow levels and balances upper facial muscles.", 
    effectHi: "पीनियल हार्मोन प्रवाह नियंत्रित कर मानसिक तनाव को विलीन करता है।", 
    curesEn: "Chronic front migraine, sleep irregularities, sinus muscle strain.", 
    curesHi: "सिरदर्द, पुरानी माइग्रेन, अशांत नींद और मानसिक बेचैनी।" 
  },
  { 
    id: "occipital", 
    nameEn: "Occiput - Suboccipital Ridge", 
    nameHi: "मस्तिष्क पश्चिम - ओसीपुट नाड़ी", 
    position: { top: "62%", left: "46%" }, 
    locationEn: "Base indentation at the back of the skull", 
    locationHi: "सिर के पीछे गर्दन से जोड़ने वाली हड्डी के गड्ढे", 
    actionEn: "Firm circular upward kneading on both left and right hollows", 
    actionHi: "दोनों तरफ के खोखले किनारों पर ऊपर की ओर दबाते हुए मालिश करें", 
    effectEn: "Decompresses muscle contraction surrounding cervical spinal arteries.", 
    effectHi: "मस्तिष्क को जाने वाली मुख्य रक्त वाहिनियों के दबाव को हटाता है।", 
    curesEn: "Cervical headache, tension stiffness, severe vertigo spells.", 
    curesHi: "सर्वाइकल जनित चक्कर आना, गर्दन की जकड़न और सिर के पीछे का दर्द।" 
  },
  { 
    id: "auricular", 
    nameEn: "Shen Men - Ear Gate Node", 
    nameHi: "कर्ण शेनमेन - शमन द्वार", 
    position: { top: "48%", left: "76%" }, 
    locationEn: "Cartilage bowl of upper ear triangular fossa", 
    locationHi: "कान के ऊपरी तिकोने गड्ढे की कार्टिलेज घाटी", 
    actionEn: "Pinch compress with thumb and index fingers, gentle rolling", 
    actionHi: "अंगूठे और तर्जनी उंगली से दबाते हुए हल्के से सहलाएं", 
    effectEn: "Triggers visceral vagal reflexes that immediately slows systemic pulse panic.", 
    effectHi: "वेगस तंत्रिका को सक्रिय कर दिल की धड़कन व मानसिक तनाव तुरंत कम करता है।", 
    curesEn: "Acute panic attacks, localized muscle pains, systemic anxiety.", 
    curesHi: "अचानक होने वाली घबराहट, तीव्र बदन दर्द और बेचैनी।" 
  }
];

// Dynamic Acupressure Point Charts dataset for the visual section
const visualCardsData = {
  body: {
    id: "body",
    titleEn: "Human Body Point Chart",
    titleHi: "मानव शरीर मर्म चार्ट",
    subtitleEn: "Somatic full-body connection nodes",
    subtitleHi: "सम्पूर्ण शरीर के महत्वपूर्ण मर्म बिंदु",
    image: "/images/photo-1745558420024-5d7a06086b78.jpg",
    color: "#2D6A4F",
    points: [
      {
        nameEn: "GV 20 (Baihui - Crown Apex)",
        nameHi: "GV 20 (सहस्रार मर्म - शिर शिखर)",
        coordinate: { top: "10%", left: "50%" },
        curesEn: "Chronic migraines, severe mental fatigue, sleep latency/insomnia, anxiety attacks.",
        curesHi: "अत्यधिक मानसिक तनाव, पुराना आधासीसी दर्द, गंभीर अनिद्रा और बेचैनी।",
        actionEn: "Apply vertical gentle pressure using index fingers for 2 minutes with slow breathing.",
        actionHi: "दो उंगलियों से शिर के मध्य ऊपर से नीचे की ओर हल्का दबाव दें और गहरी सांसें लें।"
      },
      {
        nameEn: "LI 4 (Hegu - Source energy)",
        nameHi: "LI 4 (हेगू मर्म - हस्त प्राण)",
        coordinate: { top: "52%", left: "32%" },
        curesEn: "Headaches, chronic toothaches, neck/shoulder stiffness, sinus blockages.",
        curesHi: "तीव्र सिरदर्द, दांतों का पुराना दर्द, गर्दन की जकड़न और साइनस ब्लाकेज।",
        actionEn: "Slide into the fleshy web between thumb and index finger; pinch firmly in circular strokes.",
        actionHi: "अंगूठे और तर्जनी के बीच खाली मांसल जगह को अंगूठे से दबाएं और गोल घुमाएं।"
      },
      {
        nameEn: "ST 36 (Zusanli - Longevity Node)",
        nameHi: "ST 36 (जूसानली - घुटना दीर्घायु बिंदु)",
        coordinate: { top: "75%", left: "48%" },
        curesEn: "Indigestion, severe fatigue, gastric flatulence, weakened immunity.",
        curesHi: "अपच, पेट की पुरानी गैस, शारीरिक कमजोरी और रोग प्रतिरोधक क्षमता में अचानक गिरावट।",
        actionEn: "Locate four finger-widths below the kneecap. Rub firmly in deep circular motions daily.",
        actionHi: "घुटने के जोड़ से चार उंगली नीचे बाहरी पिंडली पर जोर से गोल-गोल रगड़ें।"
      },
      {
        nameEn: "GB 21 (Jianjing - Shoulder Ridge)",
        nameHi: "GB 21 (स्कंध मर्म - कंधे की नसें)",
        coordinate: { top: "22%", left: "42%" },
        curesEn: "Shoulder tension, cervical spondylosis stiffness, emotional stress, muscle blockages.",
        curesHi: "कंधों की जकड़न, सर्वाइकल स्पॉन्डिलाइटिस, गर्दन का अकड़ना व पोस्ट्यूरल दर्द।",
        actionEn: "Pinch the muscle ridge mid-shoulder between thumb and fingers, squeeze downward.",
        actionHi: "कंधे के ऊपरी ढलान वाले मांस को अंगूठे व उंगलियों से कसकर पकड़कर नीचे की ओर दबाएं।"
      }
    ]
  },
  hand: {
    id: "hand",
    titleEn: "Hand Pressure Points",
    titleHi: "हस्त दबाव मर्म चार्ट",
    subtitleEn: "Reflexology palm neural receptors",
    subtitleHi: "हाथ की संवेदनशील तंत्रिकाओं के दबाव केंद्र",
    image: "/images/photo-1706795033735-823bb5fde87b.jpg",
    color: "#40916C",
    points: [
      {
        nameEn: "Cerebral Pituitary Tip (मस्तिष्क पीयूष मर्म)",
        nameHi: "मस्तिष्क शिखर प्रतिवर्त",
        coordinate: { top: "22%", left: "48%" },
        curesEn: "Mental strain, chronic overthinking, stress-related insomnia, cognitive fog.",
        curesHi: "अत्यधिक नकारात्मक विचार, अनिद्रा रोग, मानसिक कमजोरी और एकाग्रता अभाव।",
        actionEn: "Pinch of hold the top tip portion of the major thumb using opposing nails.",
        actionHi: "अंगूठे की ठीक ऊपरी नोक के मध्य भाग को दूसरे हाथ के अंगूठे व उंगली से कसकर दबाएं।"
      },
      {
        nameEn: "Thyroid & Lung Zone (कंठ व श्वसन केंद्र)",
        nameHi: "थायराइड एवं फुफ्फुस मर्म",
        coordinate: { top: "42%", left: "38%" },
        curesEn: "Slow cellular metabolism, asthma spasms, shallow breath rhythms, chronic fatigue.",
        curesHi: "श्वसन नलियों का अवरोध, थायराइड असंतुलन, खांसी कष्ट और हर समय सुस्ती रहना।",
        actionEn: "Press the soft base ridge below the thumb using rotary clockwise thumb sweeps.",
        actionHi: "अंगूठे के पर्वत के नीचे उठे स्थान को अंगूठे से गोल घुमाते हुए गहरा दबाएं।"
      },
      {
        nameEn: "Heart Zone (हृदय चक्र प्रतिवर्त)",
        nameHi: "हृदय प्रतिवर्त मर्म",
        coordinate: { top: "54%", left: "62%" },
        curesEn: "Chest tightness, nervous heart palpitations, deep throat irritation, panic comfort.",
        curesHi: "हृदय की धड़कन बढ़ना, अचानक घबराहट महसूस होना, और सांस लेने का अवरोध।",
        actionEn: "Apply firm downward pressure with opposite thumb margin; align with slow exhales.",
        actionHi: "लयबद्ध गहरे श्वास के साथ अपने अंगूठे के किनारे से हथेली के बाईं ओर नीचे को दबाएं।"
      },
      {
        nameEn: "Acu-Digestive Center (जठराग्नि व पेट)",
        nameHi: "आमाशय प्रतिवर्त मर्म - पाचन",
        coordinate: { top: "68%", left: "45%" },
        curesEn: "Stomach bloating, gastric flatulence, chronic constipation, slow digestion.",
        curesHi: "पेट फूलना, गैस बनना, पेट साफ न होना, भोजन का सही पाचन न होना व मरोड़ आना।",
        actionEn: "Press using the tip of your thumb or knuckle recursively for 60 seconds.",
        actionHi: "हथेली के ठीक बीच गहरे भाग को उंगली के जोड़ से तेजी से २०-३० बार दबाएं व छोड़ें।"
      }
    ]
  },
  foot: {
    id: "foot",
    titleEn: "Foot Reflexology Points",
    titleHi: "पाद रिफ्लेक्सोलॉजी मर्म",
    subtitleEn: "Neurological base sole connections",
    subtitleHi: "तलवे के प्रमुख संवेदनशील तंत्रिका दबाव केंद्र",
    image: "/images/photo-1675159364615-38e1f6b62282.jpg",
    color: "#52B788",
    points: [
      {
        nameEn: "Immune Lymph Zone (रोग प्रतिरोधक मर्म)",
        nameHi: "लसीका व प्रतिरक्षी मर्म",
        coordinate: { top: "20%", left: "65%" },
        curesEn: "Frequent colds, sinus blockages, lymphatic blocks, slow circulation.",
        curesHi: "सर्दी-जुकाम बार-बार होना, साइनस जकड़न, शरीर के विषैले तत्वों की शुद्धि।",
        actionEn: "Locate between toes webbing channels; squeeze upwards and knead gently.",
        actionHi: "पैरों की उंगलियों के बीच के खांचों को दबाते हुए ऊपर खींचें व सहलाएं।"
      },
      {
        nameEn: "Solar Plexus Center (सूर्य मर्म - नाभि संतुलन)",
        nameHi: "सौर मर्म चक्र - नाभि धरन",
        coordinate: { top: "48%", left: "52%" },
        curesEn: "Anxiety, chronic fatigue, hyper-tension stress, respiratory panic triggers.",
        curesHi: "चिंता, थकान, अचानक घबराहट होना, पैनिक अटैक और नाभि का डिगना।",
        actionEn: "Press firmly with thumb center; hold steady while taking five deep deep breaths.",
        actionHi: "तलवे के मध्य भाग के ठीक आंतरिक गहरा भाग पर १० सेकंड लगातार दबाव दें।"
      },
      {
        nameEn: "Inner Spinal Cord border (रीढ़ की हड्डी मर्म)",
        nameHi: "रीढ़ की हड्डी प्रतिवर्त रेखा",
        coordinate: { top: "62%", left: "30%" },
        curesEn: "Posture back stiffness, slip disc pressures, chronic cervical neck pain.",
        curesHi: "कमर का लचीलापन सुधारना, रीढ़ के कशेरुकाओं का संपीड़न और गर्दन दर्द।",
        actionEn: "Slide the thumb along the inner side ridge from heel edge towards big toe base.",
        actionHi: "तलवे के अंदरूनी किनारे की हड्डी के सहारे नीचे से ऊपर की ओर अंगूठा सरकाएं।"
      },
      {
        nameEn: "Sciatic Spine Heel Area (साइटिका और एड़ी मर्म)",
        nameHi: "साइटिका एड़ी मर्म क्षेत्र",
        coordinate: { top: "80%", left: "55%" },
        curesEn: "Sciatic leg shootup nerve pains, severe heel spurs, lower lumbar spine discomfort.",
        curesHi: "साइटिका का तेज खिंचाव, एड़ी का मर्म दर्द और कमर के निचले भाग का भारीपन।",
        actionEn: "Apply strong sliding linear pressure across the heel base contour.",
        actionHi: "एड़ी के निचले कठोर उभार पर बंद मुट्ठी के जोड़ से निरंतर तीव्र घर्षण करें।"
      }
    ]
  }
};

export default function Home() {
  const { language, t } = useLanguage();
  const [heroSlides, setHeroSlides] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [featuredServices, setFeaturedServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [chakras, setChakras] = useState([]);
  const [selectedChakra, setSelectedChakra] = useState(null);
  const [gallerySample, setGallerySample] = useState([]);
  
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const slideInterval = useRef(null);

  // New slider states and interactive reflex states
  const [activeDoctorIndex, setActiveDoctorIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [activeReflexTab, setActiveReflexTab] = useState("chakras");
  
  const [selectedHandPoint, setSelectedHandPoint] = useState(handReflexPoints[0]);
  const [selectedFootPoint, setSelectedFootPoint] = useState(footReflexPoints[0]);
  const [selectedBrainPoint, setSelectedBrainPoint] = useState(brainReflexPoints[0]);

  // Acupressure Points Visual Section states
  const [selectedVisualCard, setSelectedVisualCard] = useState(null); // 'body', 'hand', 'foot' or null
  const [selectedVisualPointIndex, setSelectedVisualPointIndex] = useState(0);

  // Handle responsive check
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Load and refresh everything from the dynamic server APIs
  const fetchAllData = async () => {
    try {
      setLoading(true);
      setError(false);
      
      const heroRes = await homeService.getHeroData();
      const doctorRes = await doctorService.getDoctorData();
      const servicesRes = await servicesService.getServicesData();
      const testimonialsRes = await homeService.getTestimonials();
      const chakraRes = await homeService.getChakras();
      const galleryRes = await galleryService.getGalleryData();

      setHeroSlides(heroRes[language] || []);
      setDoctors(doctorRes[language] || []);
      
      // Get first 3 services as preview
      const list = servicesRes[language] || [];
      setFeaturedServices(list.slice(0, 3));

      const loadedChakras = chakraRes[language] || [];
      setChakras(loadedChakras);
      if (loadedChakras.length > 0) {
        setSelectedChakra(loadedChakras[0]);
      }

      setTestimonials(testimonialsRes[language] || []);
      
      // Get first 6 images as gallery preview
      setGallerySample(galleryRes.slice(0, 6));
    } catch (err) {
      console.error("Home page database connection failed:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, [language]);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // Slide interval control
  useEffect(() => {
    if (heroSlides.length > 0) {
      slideInterval.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
      }, 5000);
    }
    return () => clearInterval(slideInterval.current);
  }, [heroSlides]);

  if (loading) {
    return (
      <div id="home-loader-screen" className="container text-center section-padding" style={{ marginTop: "120px" }}>
        <div className="spinner-border text-success" role="status" style={{ width: "3rem", height: "3rem" }}></div>
        <p className="mt-3 text-muted fw-semibold">{t("loading_data")}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div id="home-error-screen" className="container text-center section-padding" style={{ marginTop: "120px" }}>
        <div className="alert alert-danger d-inline-block mx-auto max-w-lg shadow-sm">
          <p className="fw-bold mb-1">{t("error_carrying")}</p>
          <button onClick={fetchAllData} className="btn btn-outline-danger btn-sm mt-3 px-4 rounded-pill">
            {t("retry")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="home-view-container" className="home-container" style={{ marginTop: "75px" }}>
      
      {/* 1. HERO CAROUSEL SECTION */}
      <section id="hero-slider-section" className="hero-carousel">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero-slide ${index === currentSlide ? "active" : ""}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="hero-overlay"></div>
            <div className="container-lg">
              <div className="hero-content">
                <span className="section-tag mb-2" style={{ color: "#52B788" }}>HOLISTICA WELLNESS</span>
                <h1 className="hero-title">{slide.title}</h1>
                <p className="hero-subtitle">{slide.subtitle}</p>
                <div className="d-flex flex-wrap gap-2">
                  <Link to={slide.ctaLink} className="btn-premium-green">
                    {slide.ctaText}
                  </Link>
                  <Link to="/services" className="btn-premium-outline">
                    Explore Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
        {/* Dot Indicators */}
        <div id="carousel-indicator-dots" className="slider-dots">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`slider-dot ${index === currentSlide ? "active" : ""}`}
            />
          ))}
        </div>
      </section>

      {/* 2. HIGHLY POLISHED ABOUT PREVIEW SECTION WITH CLINICAL TRUST BAIL */}
      <section id="about-preview-section" className="section-padding bg-white">
        <div className="container-lg">
          <div className="row g-5 align-items-center">
            
            {/* Left Column: Overlapping Luxury Bento Photo Collage */}
            <div className="col-12 col-lg-6" data-aos="fade-right">
              <div className="position-relative pe-4 pb-4">
                {/* Main Large Clinical Treatment Image */}
                <img
                  id="preview-wellness-hand-img"
                  src="/images/photo-1519823551278-64ac92734fb1.jpg"
                  alt="Acupressure Professional Treatment Clinic"
                  className="img-fluid rounded-4 shadow"
                  style={{ height: "400px", width: "90%", objectFit: "cover" }}
                  referrerPolicy="no-referrer"
                />
                
                {/* Secondary Overlapping Hand Massage Image */}
                <img
                  src="/images/photo-1544367567-0f2fcb009e0b.jpg"
                  alt="Traditional Marma Acupressure Healing"
                  className="position-absolute rounded-4 shadow-lg border border-3 border-white"
                  style={{ 
                    height: "220px", 
                    width: "220px", 
                    bottom: "0", 
                    right: "0", 
                    objectFit: "cover",
                    zIndex: 10
                  }}
                  referrerPolicy="no-referrer"
                />

                {/* Golden Floating Trust Badge */}
                <div 
                  className="position-absolute text-white p-3 rounded-4 shadow" 
                  style={{ 
                    top: "30px", 
                    right: "20px", 
                    backgroundColor: "#1B4332", 
                    zIndex: 12,
                    border: "1.5px solid #FFC300",
                    backdropFilter: "blur(6px)"
                  }}
                >
                  <p className="fw-bold mb-0 text-center" style={{ fontSize: "1.25rem", color: "#FFC300" }}>15+</p>
                  <p className="mb-0 text-uppercase fw-semibold" style={{ fontSize: "0.62rem", letterSpacing: "0.08em" }}>
                    {language === "en" ? "Years Trust" : "वर्षों का विश्वास"}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic Typographic Narrative & Philosophy Checks */}
            <div className="col-12 col-lg-6" data-aos="fade-left">
              <span className="section-tag" style={{ backgroundColor: "#EAF5F0", color: "#2D6A4F", border: "1px solid rgba(45,106,79,0.15)" }}>
                {t("about")}
              </span>
              <h2 className="section-title mb-3" style={{ color: "#1B4332", fontSize: "2.5rem" }}>
                {language === "en" ? "A Medical Sanctuary Crafted for Drug-Free Wellness" : "बिना दवा के रोगमुक्ति का पावन मेडिकल देवालय"}
              </h2>
              <p className="lead text-success fw-semibold mb-3" style={{ color: "#2D6A4F", fontSize: "1.1rem" }}>
                {t("tagline")}
              </p>
              <p className="text-secondary lh-lg mb-4" style={{ fontSize: "0.95rem" }}>
                {language === "en" 
                  ? "At Holistica Wellness Center, we do not simply suppress your physical pain; we eradicate symptoms at their root. By combining ancient Ayurvedic Marma secrets, bio-magnetic stimulation, and computerized diagnostics, our certified specialists relieve back pain, cervical spondylosis, and severe knee join disorders safely and permanently."
                  : "हॉलिस्टिका वेलनेस सेंटर में हम केवल बीमारी के लक्षणों को नहीं दबाते, बल्कि कष्ट को जड़ से ख़त्म करते हैं। प्राचीन आयुर्वेदिक मर्म बिंदुओं के दबाव, कॉस्मिक रेकी प्राण ऊर्जा एवं आधुनिक मशीनीकृत कंप्यूटर परीक्षणों द्वारा हम साइटिका, सर्वाइकल और घुटने के पुराने दर्दों से स्थायी मुक्ति प्रदान करते हैं।"
                }
              </p>

              {/* Core Philosophy Bullet List */}
              <div className="row g-3 mb-4">
                <div className="col-12 col-sm-6">
                  <div className="d-flex align-items-start gap-3">
                    <div 
                      className="d-flex align-items-center justify-content-center text-success rounded-circle" 
                      style={{ backgroundColor: "rgba(45, 106, 79, 0.08)", minWidth: "30px", height: "30px" }}
                    >
                      ✓
                    </div>
                    <div>
                      <h6 className="fw-bold text-dark mb-1" style={{ fontSize: "0.92rem" }}>
                        {language === "en" ? "100% Drug-Free Healing" : "१००% दवा-मुक्त चिकित्सा"}
                      </h6>
                      <p className="text-muted mb-0" style={{ fontSize: "0.78rem" }}>
                        {language === "en" ? "Zero pills, side effects, or chemical interventions" : "बिना केमिकल दवाइयों के प्राकृतिक उपचार"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-12 col-sm-6">
                  <div className="d-flex align-items-start gap-3">
                    <div 
                      className="d-flex align-items-center justify-content-center text-success rounded-circle" 
                      style={{ backgroundColor: "rgba(45, 106, 79, 0.08)", minWidth: "30px", height: "30px" }}
                    >
                      ✓
                    </div>
                    <div>
                      <h6 className="fw-bold text-dark mb-1" style={{ fontSize: "0.92rem" }}>
                        {language === "en" ? "Root Cause Diagnosis" : "गहन सटीक नाड़ी परीक्षण"}
                      </h6>
                      <p className="text-muted mb-0" style={{ fontSize: "0.78rem" }}>
                        {language === "en" ? "Aculife scanners evaluate exact blocked channels" : "एक्यूलाइफ द्वारा दबे अंगों की सटीक जांच"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-12 col-sm-6">
                  <div className="d-flex align-items-start gap-3">
                    <div 
                      className="d-flex align-items-center justify-content-center text-success rounded-circle" 
                      style={{ backgroundColor: "rgba(45, 106, 79, 0.08)", minWidth: "30px", height: "30px" }}
                    >
                      ✓
                    </div>
                    <div>
                      <h6 className="fw-bold text-dark mb-1" style={{ fontSize: "0.92rem" }}>
                        {language === "en" ? " Uttarakhand Alternate approved" : "उत्तराखंड शासन अधिकृत विशेषज्ञ"}
                      </h6>
                      <p className="text-muted mb-0" style={{ fontSize: "0.78rem" }}>
                        {language === "en" ? " Uttarakhand Alternate Medical Registry, dehradun practitioners" : "आयुष वैकल्पिक चिकित्सा देहरादून द्वारा प्रमाणित चिकित्सक"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-12 col-sm-6">
                  <div className="d-flex align-items-start gap-3">
                    <div 
                      className="d-flex align-items-center justify-content-center text-success rounded-circle" 
                      style={{ backgroundColor: "rgba(45, 106, 79, 0.08)", minWidth: "30px", height: "30px" }}
                    >
                      ✓
                    </div>
                    <div>
                      <h6 className="fw-bold text-dark mb-1" style={{ fontSize: "0.92rem" }}>
                        {language === "en" ? "Seven Chakra Harmonizing" : "सप्त चक्र प्राण संरेखण"}
                      </h6>
                      <p className="text-muted mb-0" style={{ fontSize: "0.78rem" }}>
                        {language === "en" ? "Cleanse stress and restore aura balance" : "तनाव मुक्ति कर सकारात्मक ऊर्जा का संचार"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons Link */}
              <div className="d-flex flex-wrap gap-3 align-items-center pt-2">
                <Link to="/about" className="btn btn-success rounded-pill px-4 py-2.5 fw-bold" style={{ backgroundColor: "#2D6A4F", border: "none", fontSize: "0.9rem" }}>
                  {t("read_more")} <ArrowRight size={16} className="ms-1" />
                </Link>
                <Link to="/contact" className="btn btn-outline-success rounded-pill px-4 py-2.5 fw-bold" style={{ color: "#2D6A4F", borderColor: "#2D6A4F", fontSize: "0.9rem" }}>
                  {language === "en" ? "Consult Online" : "परामर्श स्लॉट लें"}
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. MEET OUR CERTIFIED CLINICAL TEAM */}
      {doctors.length > 0 && (
        <section id="doctor-introduction-section" className="section-padding" style={{ backgroundColor: "#F7F9F7" }}>
          <div className="container-lg">
            <div className="text-center mb-5" data-aos="fade-up">
              <span className="section-tag">{t("dr_sections_title")}</span>
              <h2 className="section-title mb-2">
                {language === "en" ? "Our Certified Healers & Wellness Specialists" : "हमारे प्रमाणित विशेषज्ञ एवं चिकित्सक"}
              </h2>
              <p className="text-muted max-w-2xl mx-auto">
                {language === "en" 
                  ? "Meet Uttarakhand's respected drug-free healing experts combining traditional Vedic Marma practices with advanced computerized diagnostic devices."
                  : "ऋषिकेश एवं उत्तराखंड के सुप्रसिद्ध प्राकृतिक स्वास्थ्य विशेषज्ञों से मिलें, जो पारंपरिक वैदिक निदान एवं आधुनिक तकनीकी उपकरणों के समन्वय से सेवा प्रदान करते हैं।"}
              </p>
            </div>

            {/* Elegant Doctor Slider Carousel Wrapper */}
            <div className="position-relative px-md-5 mt-4">
              <div className="row g-4 justify-content-center align-items-stretch">
                {(isMobile 
                  ? [doctors[activeDoctorIndex]] 
                  : [
                      doctors[activeDoctorIndex], 
                      doctors[(activeDoctorIndex + 1) % doctors.length], 
                      doctors[(activeDoctorIndex + 2) % doctors.length]
                    ]
                ).map((doc, index) => {
                  if (!doc) return null;
                  return (
                    <div key={doc.id || index} className="col-12 col-md-4" data-aos="fade-up" style={{ transition: "all 0.5s ease" }}>
                      <div className="doctor-profile-premium-card shadow-sm h-100 d-flex flex-column">
                        <div className="doctor-avatar-wrapper position-relative" style={{ height: "300px", overflow: "hidden" }}>
                          <img
                            src={doc.image || "/images/photo-1622253692010-333f2da6031d.jpg"}
                            alt={doc.name}
                            className="doctor-card-img w-100 h-100"
                            style={{ objectFit: "cover", transition: "transform 0.5s ease" }}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = "/images/photo-1622253692010-333f2da6031d.jpg";
                            }}
                          />
                          <span className="doctor-experience-tag bg-success text-white px-3 py-1 position-absolute bottom-0 right-0 m-3 rounded-pill fw-bold" style={{ backgroundColor: "#2D6A4F" }}>
                            {doc.experience}
                          </span>
                        </div>
                        <div className="p-4 d-flex flex-column flex-grow-1 justify-content-between" style={{ backgroundColor: "#ffffff" }}>
                          <div>
                            <h4 className="fw-bold text-dark mb-1" style={{ fontSize: "1.3rem" }}>{doc.name}</h4>
                            <span className="text-success small fw-bold d-block mb-3" style={{ color: "#2D6A4F" }}>{doc.title}</span>
                            
                            <div className="mb-3 d-flex flex-wrap gap-1">
                              <span className="badge bg-light text-secondary p-2 rounded text-start" style={{ fontSize: '0.72rem', border: '1px solid rgba(0,0,0,0.05)', whiteSpace: 'normal', color: "#555" }}>
                                🎓 {doc.qualification}
                              </span>
                              <span className="badge p-2 rounded text-start" style={{ fontSize: '0.72rem', backgroundColor: "#EAF5F0", color: '#2D6A4F', border: '1px solid rgba(45,106,79,0.1)', whiteSpace: 'normal' }}>
                                ⚡ {doc.specialization?.split(",")[0]}
                              </span>
                            </div>
                            
                            <p className="text-muted small lh-relaxed mb-4" style={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                              {doc.description}
                            </p>
                          </div>

                          <Link to="/contact" className="btn btn-outline-success btn-sm w-100 rounded-pill fw-bold" style={{ color: "#2D6A4F", borderColor: "#2D6A4F" }}>
                            {t("book_now")}
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Slider Arrow Controllers */}
              {doctors.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveDoctorIndex((prev) => (prev === 0 ? doctors.length - 1 : prev - 1))}
                    className="btn btn-light rounded-circle shadow position-absolute top-50 translate-middle-y d-none d-md-flex align-items-center justify-content-center"
                    style={{ width: "45px", height: "45px", border: "1px solid rgba(0,0,0,0.05)", zIndex: 10, left: "-10px", color: "#2D6A4F" }}
                    aria-label="Previous Doctor"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={() => setActiveDoctorIndex((prev) => (prev + 1) % doctors.length)}
                    className="btn btn-light rounded-circle shadow position-absolute top-50 translate-middle-y d-none d-md-flex align-items-center justify-content-center"
                    style={{ width: "45px", height: "45px", border: "1px solid rgba(0,0,0,0.05)", zIndex: 10, right: "-10px", color: "#2D6A4F" }}
                    aria-label="Next Doctor"
                  >
                    <ChevronRight size={24} />
                  </button>

                  {/* Mobile Navigation controls */}
                  <div className="d-flex justify-content-between align-items-center d-md-none mt-4 px-2">
                    <button
                      onClick={() => setActiveDoctorIndex((prev) => (prev === 0 ? doctors.length - 1 : prev - 1))}
                      className="btn btn-sm btn-outline-success rounded-pill px-3 d-flex align-items-center gap-1"
                      style={{ color: "#2D6A4F", borderColor: "#2D6A4F" }}
                    >
                      <ChevronLeft size={16} /> {language === "en" ? "Prev" : "पीछे"}
                    </button>
                    <span className="small text-muted fw-bold">
                      {activeDoctorIndex + 1} / {doctors.length}
                    </span>
                    <button
                      onClick={() => setActiveDoctorIndex((prev) => (prev + 1) % doctors.length)}
                      className="btn btn-sm btn-outline-success rounded-pill px-3 d-flex align-items-center gap-1"
                      style={{ color: "#2D6A4F", borderColor: "#2D6A4F" }}
                    >
                      {language === "en" ? "Next" : "आगे"} <ChevronRight size={16} />
                    </button>
                  </div>

                  {/* Slider Indicator Dots */}
                  <div className="d-flex justify-content-center gap-2 mt-4">
                    {doctors.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveDoctorIndex(idx)}
                        className="rounded-circle p-0"
                        style={{
                          width: idx === activeDoctorIndex ? "12px" : "8px",
                          height: idx === activeDoctorIndex ? "12px" : "8px",
                          backgroundColor: idx === activeDoctorIndex ? "#2D6A4F" : "#cbd5e1",
                          border: "none",
                          transition: "all 0.3s ease",
                          cursor: "pointer"
                        }}
                        title={`Slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 4. DYNAMIC INTERACTIVE ENERGY SCIENCES & REFLEXOLOGY SYSTEM */}
      <section id="seven-chakras-display" className="section-padding bg-white border-top border-light">
        <div className="container-lg">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-tag" style={{ backgroundColor: "#EAF5F0", color: "#2D6A4F", border: "1px solid rgba(45,106,79,0.15)" }}>
              {language === "en" ? "Diagnostic Energy Sciences" : "ऊर्जा एवं प्राकृतिक रिफ्लेक्सोलॉजी विज्ञान"}
            </span>
            <h2 className="section-title mb-2">{language === "en" ? "Interactive Energy & Organ Reflex Map" : "सक्रिय ऊर्जा चक्र एवं शरीर रिफ्लेक्सोलॉजी केंद्र"}</h2>
            <p className="text-muted max-w-2xl mx-auto mb-4">
              {language === "en"
                ? "Every physical disease connects to neuro-chemical and bio-magnetic blockages. Select a map below, click on any glowing active node to explore location, stimulation method, and medical effects."
                : "प्रत्येक शारीरिक कष्ट अदृश्य नाड़ी अवरोधों व टॉक्सिन्स जमाव से जुड़ा है। नीचे संरेखण का चयन करें, और जानें कि हथेली, पैर या मस्तक की नसों को दबाने से रोग कैसे ठीक होते हैं।"}
            </p>

            {/* Premium Pill Tabs Controller */}
            <div className="reflexology-tabs-container mt-4">
              <button
                onClick={() => setActiveReflexTab("chakras")}
                className={`reflexology-tab-btn ${activeReflexTab === "chakras" ? "active" : ""}`}
                aria-label="Seven Chakras Tab"
              >
                <Activity size={16} />
                {language === "en" ? "7 Chakras" : "सप्त चक्र"}
              </button>
              <button
                onClick={() => setActiveReflexTab("hand")}
                className={`reflexology-tab-btn ${activeReflexTab === "hand" ? "active" : ""}`}
                aria-label="Hand Reflexology Tab"
              >
                <Heart size={16} />
                {language === "en" ? "Hand Reflex" : "हस्त रिफ्लेक्स"}
              </button>
              <button
                onClick={() => setActiveReflexTab("foot")}
                className={`reflexology-tab-btn ${activeReflexTab === "foot" ? "active" : ""}`}
                aria-label="Foot Reflexology Tab"
              >
                <Activity size={16} />
                {language === "en" ? "Foot Reflex" : "पाद रिफ्लेक्स"}
              </button>
              <button
                onClick={() => setActiveReflexTab("brain")}
                className={`reflexology-tab-btn ${activeReflexTab === "brain" ? "active" : ""}`}
                aria-label="Brain Channels Tab"
              >
                <Info size={16} />
                {language === "en" ? "Brain & Head" : "मस्तिष्क नाड़ी"}
              </button>
            </div>
          </div>

          <div className="chakra-interactive-layout align-items-stretch" data-aos="zoom-in" style={{ gridTemplateColumns: isMobile ? "1fr" : "440px 1fr" }}>
            {/* COLUMN A: Dynamic Graphic Board (Determined by active tab) */}
            <div className="reflex-map-board">
              {/* Decorative dynamic grid mesh */}
              <div 
                className="position-absolute w-100 h-100" 
                style={{ 
                  background: "radial-gradient(circle, rgba(82,183,136,0.1) 0%, transparent 80%)", 
                  zIndex: 0 
                }} 
              />

              {/* 1. SEVEN CHAKRAS SYSTEM */}
              {activeReflexTab === "chakras" && (
                <>
                  {/* Sushumna Nadi line vertically centered */}
                  <div 
                    className="position-absolute" 
                    style={{ 
                      top: "40px", 
                      bottom: "40px", 
                      left: "50%", 
                      transform: "translateX(-50%)", 
                      width: "4px", 
                      background: "linear-gradient(to bottom, #A855F7, #6366F1, #06B6D4, #22C55E, #EAB308, #F97316, #EF4444)", 
                      opacity: 0.60,
                      zIndex: 1 
                    }} 
                  />

                  {/* Nodes Layer */}
                  <div className="reflex-grid-nodes-layer">
                    {chakras.map((ch, idx) => {
                      const isActive = selectedChakra && selectedChakra.id === ch.id;
                      // Distribute dynamically vertically
                      const verticalPercent = 12 + idx * 12.5; 
                      return (
                        <button
                          key={ch.id || idx}
                          onClick={() => setSelectedChakra(ch)}
                          className={`reflex-pulse-node ${isActive ? "active" : ""}`}
                          style={{
                            top: `${verticalPercent}%`,
                            left: "50%",
                            color: ch.color,
                            backgroundColor: isActive ? "#ffffff" : "#141414",
                            borderColor: ch.color,
                            boxShadow: isActive ? `0 0 25px ${ch.color}` : `0 0 8px rgba(0,0,0,0.5)`
                          }}
                          title={ch.name}
                        >
                          <span style={{ fontSize: "0.78rem" }}>{7 - idx}</span>
                          <div className="reflex-node-glow-ring" style={{ color: ch.color }} />
                        </button>
                      );
                    })}
                  </div>

                  <span className="text-uppercase xsmall fw-bold position-absolute bottom-0 text-success mb-3 tracking-wider text-center" style={{ fontSize: "0.65rem", zIndex: 10 }}>
                    {language === "en" ? "SUSHUMNA ENERGY FLOW" : "सुषुम्ना प्राण प्रवाह"}
                  </span>
                </>
              )}

              {/* 2. HAND REFLEXOLOGY ILLUSTRATION */}
              {activeReflexTab === "hand" && (
                <>
                  {/* Clean SVG hand silhouette backdrop */}
                  <div className="vector-anatomical-backdrop">
                    <svg viewBox="0 0 100 100" className="w-100 h-100" style={{ color: "#2D6A4F" }}>
                      <path 
                        d="M30,95 C30,95 28,65 24,55 C22,50 14,46 12,38 C10,30 20,25 24,35 C26,40 28,45 28,45 C28,45 24,20 22,10 C20,2 28,0 30,8 C32,16 35,38 35,38 C35,38 36,15 38,5 C40,-2 48,-1 48,6 C48,14 47,38 47,38 C47,38 52,18 55,8 C58,0 64,2 64,10 C64,18 61,42 61,42 C61,42 66,24 70,16 C74,10 79,12 79,19 C79,26 71,50 71,50 C71,50 78,44 82,44 C86,44 88,49 84,55 C78,63 70,72 65,80 C60,88 56,95 56,95 Z" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="1.2" 
                        strokeLinecap="round" 
                      />
                    </svg>
                  </div>

                  {/* Pulsing Reflexology Points Layer */}
                  <div className="reflex-grid-nodes-layer">
                    {handReflexPoints.map((pt) => {
                      const isActive = selectedHandPoint && selectedHandPoint.id === pt.id;
                      return (
                        <button
                          key={pt.id}
                          onClick={() => setSelectedHandPoint(pt)}
                          className={`reflex-pulse-node ${isActive ? "active" : ""}`}
                          style={{
                            top: pt.position.top,
                            left: pt.position.left,
                            color: "#52B788",
                            boxShadow: isActive ? "0 0 25px #52B788" : "0 0 8px rgba(0,0,0,0.5)"
                          }}
                          title={language === "en" ? pt.nameEn : pt.nameHi}
                        >
                          <span style={{ fontSize: "0.68rem" }}>🎯</span>
                          <div className="reflex-node-glow-ring" style={{ color: "#52B788" }} />
                        </button>
                      );
                    })}
                  </div>

                  <span className="text-uppercase xsmall fw-bold position-absolute bottom-0 text-success mb-3 tracking-wider text-center" style={{ fontSize: "0.65rem", zIndex: 10 }}>
                    {language === "en" ? "LEFT PALM ORGANS MAPPING" : "हथेली जैविक रिफ्लेक्सोलॉजी"}
                  </span>
                </>
              )}

              {/* 3. FOOT REFLEXOLOGY ILLUSTRATION */}
              {activeReflexTab === "foot" && (
                <>
                  {/* Clean SVG foot sole silhouette backdrop */}
                  <div className="vector-anatomical-backdrop">
                    <svg viewBox="0 0 100 120" className="w-100 h-100" style={{ color: "#2D6A4F" }}>
                      <path 
                        d="M50,115 C25,115 20,95 20,80 C20,60 30,55 30,35 C30,22 25,18 28,8 C30,2 40,0 45,5 C47,1 55,1 57,5 C60,0 70,2 72,8 C75,18 70,22 70,35 C70,55 80,60 80,80 C80,95 75,115 50,115 Z" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="1.2" 
                        strokeLinecap="round" 
                      />
                    </svg>
                  </div>

                  {/* Pulsing Reflexology Points Layer */}
                  <div className="reflex-grid-nodes-layer">
                    {footReflexPoints.map((pt) => {
                      const isActive = selectedFootPoint && selectedFootPoint.id === pt.id;
                      return (
                        <button
                          key={pt.id}
                          onClick={() => setSelectedFootPoint(pt)}
                          className={`reflex-pulse-node ${isActive ? "active" : ""}`}
                          style={{
                            top: pt.position.top,
                            left: pt.position.left,
                            color: "#52B788",
                            boxShadow: isActive ? "0 0 25px #52B788" : "0 0 8px rgba(0,0,0,0.5)"
                          }}
                          title={language === "en" ? pt.nameEn : pt.nameHi}
                        >
                          <span style={{ fontSize: "0.68rem" }}>🎯</span>
                          <div className="reflex-node-glow-ring" style={{ color: "#52B788" }} />
                        </button>
                      );
                    })}
                  </div>

                  <span className="text-uppercase xsmall fw-bold position-absolute bottom-0 text-success mb-3 tracking-wider text-center" style={{ fontSize: "0.65rem", zIndex: 10 }}>
                    {language === "en" ? "SOLE OF FOOT CHANNELS" : "पैर तलवे संवेदनशील रिफ्लेक्सोलॉजी"}
                  </span>
                </>
              )}

              {/* 4. BRAIN & HEAD ACU-CHANNELS ILLUSTRATION */}
              {activeReflexTab === "brain" && (
                <>
                  {/* Clean SVG head silhouette backdrop */}
                  <div className="vector-anatomical-backdrop">
                    <svg viewBox="0 0 100 100" className="w-100 h-100" style={{ color: "#2D6A4F" }}>
                      <path 
                        d="M50,85 C25,85 20,70 20,50 C20,30 30,12 50,12 C70,12 80,30 80,50 C80,70 75,85 50,85 M20,50 C15,50 15,62 20,62 M80,50 C85,50 85,62 80,62" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="1.2" 
                        strokeLinecap="round" 
                      />
                    </svg>
                  </div>

                  {/* Pulsing Reflexology Points Layer */}
                  <div className="reflex-grid-nodes-layer">
                    {brainReflexPoints.map((pt) => {
                      const isActive = selectedBrainPoint && selectedBrainPoint.id === pt.id;
                      return (
                        <button
                          key={pt.id}
                          onClick={() => setSelectedBrainPoint(pt)}
                          className={`reflex-pulse-node ${isActive ? "active" : ""}`}
                          style={{
                            top: pt.position.top,
                            left: pt.position.left,
                            color: "#52B788",
                            boxShadow: isActive ? "0 0 25px #52B788" : "0 0 8px rgba(0,0,0,0.5)"
                          }}
                          title={language === "en" ? pt.nameEn : pt.nameHi}
                        >
                          <span style={{ fontSize: "0.68rem" }}>🎯</span>
                          <div className="reflex-node-glow-ring" style={{ color: "#52B788" }} />
                        </button>
                      );
                    })}
                  </div>

                  <span className="text-uppercase xsmall fw-bold position-absolute bottom-0 text-success mb-3 tracking-wider text-center" style={{ fontSize: "0.65rem", zIndex: 10 }}>
                    {language === "en" ? "CRANIAL & AUDITORY NODES" : "मस्तिष्क शिखर एवं कर्ण विज्ञान मर्म"}
                  </span>
                </>
              )}
            </div>

            {/* COLUMN B: Refined Diagnostic Information Card (Dynamic) */}
            <div className="d-flex flex-column h-100">
              {/* CHAKRA SELECTION DETAILS */}
              {activeReflexTab === "chakras" && selectedChakra && (
                <div className="reflex-clinical-prescription d-flex flex-column justify-content-between h-100 border border-light">
                  <div>
                    <div className="d-flex align-items-center gap-3 mb-4">
                      <div 
                        className="rounded-circle shadow-lg" 
                        style={{ 
                          width: "50px", 
                          height: "50px", 
                          backgroundColor: selectedChakra.color,
                          boxShadow: `0 0 20px ${selectedChakra.color}66`
                        }} 
                      />
                      <div>
                        <h3 className="fw-bold text-dark mb-0">{selectedChakra.name}</h3>
                        <span className="text-uppercase tracking-wider font-monospace text-muted" style={{ fontSize: "0.72rem" }}>
                          {language === "en" ? "Electro-Magnetic Energy Core" : "प्राण ऊर्जा चक्र केंद्र"}
                        </span>
                      </div>
                    </div>

                    <div className="bg-light p-3 rounded-4 mb-4 border border-light">
                      <span className="d-block text-muted xsmall uppercase tracking-wider mb-1">
                        <strong>{language === "en" ? "Organ Association:" : "प्रभाव क्षेत्र:"}</strong>
                      </span>
                      <p className="fw-bold text-dark mb-0" style={{ fontSize: "1.05rem" }}>{selectedChakra.fields}</p>
                    </div>

                    <div className="mb-4">
                      <h5 className="fw-bold text-dark mb-2 small text-uppercase tracking-wider">
                        {language === "en" ? "Systemic Healing Benefit:" : "ऊर्जा संतुलन एवं स्वास्थ्य लाभ:"}
                      </h5>
                      <p className="text-secondary lh-lg mb-0">{selectedChakra.benefit}</p>
                    </div>

                    <div className="mb-2">
                      <h5 className="fw-bold text-dark mb-2 small text-uppercase tracking-wider">
                        {language === "en" ? "Indicated Primary Treatements:" : "प्रमुख प्राकृतिक चिकित्सा उपचार:"}
                      </h5>
                      <div className="d-flex flex-wrap gap-2">
                        <span className="badge rounded px-3 py-2 text-dark" style={{ backgroundColor: "rgba(45,106,79,0.06)", fontSize: "0.78rem" }}>
                          🧘 Reiki Life-Force Harmonizer
                        </span>
                        <span className="badge rounded px-3 py-2 text-dark" style={{ backgroundColor: "rgba(45,106,79,0.06)", fontSize: "0.78rem" }}>
                          ✨ Marma Prana Stimulation
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="border-top border-light pt-4 mt-4 d-flex justify-content-between align-items-center flex-wrap gap-2">
                    <span className="text-muted small">
                      {language === "en" ? "Check and balance your corporate energy blocks." : "अपने आभा मंडल के असंतुलन की वैज्ञानिक जांच करवाएं।"}
                    </span>
                    <Link to="/contact" className="btn btn-success btn-sm rounded-pill px-4" style={{ backgroundColor: "#2D6A4F", border: "none" }}>
                      {language === "en" ? "Schedule Aura Audit" : "ऑरा जांच बुक करें"}
                    </Link>
                  </div>
                </div>
              )}

              {/* HAND REFLEXOLOGY DETAILS */}
              {activeReflexTab === "hand" && selectedHandPoint && (
                <div className="reflex-clinical-prescription d-flex flex-column justify-content-between h-100 border border-light">
                  <div>
                    <div className="d-flex align-items-center gap-3 mb-4">
                      <div 
                        className="d-flex align-items-center justify-content-center bg-success text-white rounded-circle shadow" 
                        style={{ width: "50px", height: "50px" }}
                      >
                        <Heart size={24} />
                      </div>
                      <div>
                        <h3 className="fw-bold text-dark mb-0">
                          {language === "en" ? selectedHandPoint.nameEn : selectedHandPoint.nameHi}
                        </h3>
                        <span className="text-uppercase tracking-wider font-monospace text-muted" style={{ fontSize: "0.72rem" }}>
                          {language === "en" ? "Neuro-Haptic Palm Node" : "हस्त न्यूरो-रिफ्लेक्स बिंदु"}
                        </span>
                      </div>
                    </div>

                    <div className="row g-3 mb-4">
                      <div className="col-12 col-md-6">
                        <div className="bg-light p-3 rounded-4 border border-light h-100">
                          <span className="d-block text-muted xsmall uppercase tracking-wider mb-1">
                            <strong>{language === "en" ? "Anatomical Location:" : "स्थान स्थिति:"}</strong>
                          </span>
                          <p className="small text-dark mb-0 fw-semibold">
                            {language === "en" ? selectedHandPoint.locationEn : selectedHandPoint.locationHi}
                          </p>
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="bg-success bg-opacity-10 p-3 rounded-4 border border-light h-100" style={{ borderColor: 'rgba(45,106,79,0.1)' }}>
                          <span className="d-block text-success xsmall uppercase tracking-wider mb-1">
                            <strong>{language === "en" ? "How to Press / Action:" : "दबाव क्रिया (व्हाट टू डू):"}</strong>
                          </span>
                          <p className="small text-dark mb-0 fw-bold">
                            {language === "en" ? selectedHandPoint.actionEn : selectedHandPoint.actionHi}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h5 className="fw-bold text-dark mb-2 small text-uppercase tracking-wider">
                        {language === "en" ? "Acu-Pressure Action Response (Effect):" : "दबाने से क्या होता है (प्रभाव):"}
                      </h5>
                      <p className="text-secondary lh-lg mb-0">
                        {language === "en" ? selectedHandPoint.effectEn : selectedHandPoint.effectHi}
                      </p>
                    </div>

                    <div className="mb-2">
                      <h5 className="fw-bold text-dark mb-2 small text-uppercase tracking-wider">
                        {language === "en" ? "Target Cures & Symptoms:" : "मुख्य रोग निवारण एवं संकेत:"}
                      </h5>
                      <div className="d-flex flex-wrap gap-2">
                        {(language === "en" ? selectedHandPoint.curesEn : selectedHandPoint.curesHi).split(",").map((cure, i) => (
                          <span key={i} className="disease-remedy-badge">
                            🌟 {cure.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-top border-light pt-4 mt-4 d-flex justify-content-between align-items-center flex-wrap gap-2">
                    <span className="text-muted small">
                      {language === "en" ? "Need help mapping your clinical symptoms?" : "क्या आप अपने लक्षणों के रिफ्लेक्स निदान की तलाश में हैं?"}
                    </span>
                    <Link to="/contact" className="btn btn-success btn-sm rounded-pill px-4" style={{ backgroundColor: "#2D6A4F", border: "none" }}>
                      {language === "en" ? "Consult on Call" : "विशेषज्ञ से बात करें"}
                    </Link>
                  </div>
                </div>
              )}

              {/* FOOT REFLEXOLOGY DETAILS */}
              {activeReflexTab === "foot" && selectedFootPoint && (
                <div className="reflex-clinical-prescription d-flex flex-column justify-content-between h-100 border border-light">
                  <div>
                    <div className="d-flex align-items-center gap-3 mb-4">
                      <div 
                        className="d-flex align-items-center justify-content-center bg-success text-white rounded-circle shadow" 
                        style={{ width: "50px", height: "50px" }}
                      >
                        <Activity size={24} />
                      </div>
                      <div>
                        <h3 className="fw-bold text-dark mb-0">
                          {language === "en" ? selectedFootPoint.nameEn : selectedFootPoint.nameHi}
                        </h3>
                        <span className="text-uppercase tracking-wider font-monospace text-muted" style={{ fontSize: "0.72rem" }}>
                          {language === "en" ? "Sciatic Podology Node" : "पाद रिफ्लेक्सोलॉजी ऊर्जा बिंदु"}
                        </span>
                      </div>
                    </div>

                    <div className="row g-3 mb-4">
                      <div className="col-12 col-md-6">
                        <div className="bg-light p-3 rounded-4 border border-light h-100">
                          <span className="d-block text-muted xsmall uppercase tracking-wider mb-1">
                            <strong>{language === "en" ? "Anatomical Location:" : "स्थान स्थिति:"}</strong>
                          </span>
                          <p className="small text-dark mb-0 fw-semibold">
                            {language === "en" ? selectedFootPoint.locationEn : selectedFootPoint.locationHi}
                          </p>
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="bg-success bg-opacity-10 p-3 rounded-4 border border-light h-100" style={{ borderColor: 'rgba(45,106,79,0.1)' }}>
                          <span className="d-block text-success xsmall uppercase tracking-wider mb-1">
                            <strong>{language === "en" ? "How to Press / Action:" : "दबाव क्रिया (व्हाट टू डू):"}</strong>
                          </span>
                          <p className="small text-dark mb-0 fw-bold">
                            {language === "en" ? selectedFootPoint.actionEn : selectedFootPoint.actionHi}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h5 className="fw-bold text-dark mb-2 small text-uppercase tracking-wider">
                        {language === "en" ? "Acu-Pressure Action Response (Effect):" : "दबाने से क्या होता है (प्रभाव):"}
                      </h5>
                      <p className="text-secondary lh-lg mb-0">
                        {language === "en" ? selectedFootPoint.effectEn : selectedFootPoint.effectHi}
                      </p>
                    </div>

                    <div className="mb-2">
                      <h5 className="fw-bold text-dark mb-2 small text-uppercase tracking-wider">
                        {language === "en" ? "Target Cures & Symptoms:" : "मुख्य रोग निवारण एवं संकेत:"}
                      </h5>
                      <div className="d-flex flex-wrap gap-2">
                        {(language === "en" ? selectedFootPoint.curesEn : selectedFootPoint.curesHi).split(",").map((cure, i) => (
                          <span key={i} className="disease-remedy-badge">
                            🌟 {cure.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-top border-light pt-4 mt-4 d-flex justify-content-between align-items-center flex-wrap gap-2">
                    <span className="text-muted small">
                      {language === "en" ? "We treat severe heel spur & sciatica permanently." : "हम पुराना साइटिका व एड़ी का दर्द जड़ से मुक्त करते हैं।"}
                    </span>
                    <Link to="/contact" className="btn btn-success btn-sm rounded-pill px-4" style={{ backgroundColor: "#2D6A4F", border: "none" }}>
                      {language === "en" ? "Book Healer Session" : "उपचार स्लॉट बुक करें"}
                    </Link>
                  </div>
                </div>
              )}

              {/* BRAIN ACU-NODES DETAILS */}
              {activeReflexTab === "brain" && selectedBrainPoint && (
                <div className="reflex-clinical-prescription d-flex flex-column justify-content-between h-100 border border-light">
                  <div>
                    <div className="d-flex align-items-center gap-3 mb-4">
                      <div 
                        className="d-flex align-items-center justify-content-center bg-success text-white rounded-circle shadow" 
                        style={{ width: "50px", height: "50px" }}
                      >
                        <Info size={24} />
                      </div>
                      <div>
                        <h3 className="fw-bold text-dark mb-0">
                          {language === "en" ? selectedBrainPoint.nameEn : selectedBrainPoint.nameHi}
                        </h3>
                        <span className="text-uppercase tracking-wider font-monospace text-muted" style={{ fontSize: "0.72rem" }}>
                          {language === "en" ? "Cranial Pituitary & Auricular Node" : "शिरस्थ मर्म एवं ओरिकुलर बिंदु"}
                        </span>
                      </div>
                    </div>

                    <div className="row g-3 mb-4">
                      <div className="col-12 col-md-6">
                        <div className="bg-light p-3 rounded-4 border border-light h-100">
                          <span className="d-block text-muted xsmall uppercase tracking-wider mb-1">
                            <strong>{language === "en" ? "Anatomical Location:" : "स्थान स्थिति:"}</strong>
                          </span>
                          <p className="small text-dark mb-0 fw-semibold">
                            {language === "en" ? selectedBrainPoint.locationEn : selectedBrainPoint.locationHi}
                          </p>
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="bg-success bg-opacity-10 p-3 rounded-4 border border-light h-100" style={{ borderColor: 'rgba(45,106,79,0.1)' }}>
                          <span className="d-block text-success xsmall uppercase tracking-wider mb-1">
                            <strong>{language === "en" ? "How to Press / Action:" : "दबाव क्रिया (व्हाट टू डू):"}</strong>
                          </span>
                          <p className="small text-dark mb-0 fw-bold">
                            {language === "en" ? selectedBrainPoint.actionEn : selectedBrainPoint.actionHi}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h5 className="fw-bold text-dark mb-2 small text-uppercase tracking-wider">
                        {language === "en" ? "Acu-Pressure Action Response (Effect):" : "दबाने से क्या होता है (प्रभाव):"}
                      </h5>
                      <p className="text-secondary lh-lg mb-0">
                        {language === "en" ? selectedBrainPoint.effectEn : selectedBrainPoint.effectHi}
                      </p>
                    </div>

                    <div className="mb-2">
                      <h5 className="fw-bold text-dark mb-2 small text-uppercase tracking-wider">
                        {language === "en" ? "Target Cures & Symptoms:" : "मुख्य रोग निवारण एवं संकेत:"}
                      </h5>
                      <div className="d-flex flex-wrap gap-2">
                        {(language === "en" ? selectedBrainPoint.curesEn : selectedBrainPoint.curesHi).split(",").map((cure, i) => (
                          <span key={i} className="disease-remedy-badge">
                            🌟 {cure.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-top border-light pt-4 mt-4 d-flex justify-content-between align-items-center flex-wrap gap-2">
                    <span className="text-muted small">
                      {language === "en" ? "Stabilizes over-thinking and calms panic attacks." : "सिर के मर्मों को मुक्त कर गहरे विश्राम व अनिद्रा में सहायक।"}
                    </span>
                    <Link to="/contact" className="btn btn-success btn-sm rounded-pill px-4" style={{ backgroundColor: "#2D6A4F", border: "none" }}>
                      {language === "en" ? "Book Mind Detox" : "मस्तिष्क डिटॉक्स बुक करें"}
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4.5. ACUPRESSURE POINTS VISUAL SECTION (COMPLETELY INTERACTIVE CARDS) */}
      <section id="acupressure-points-visual" className="section-padding bg-light border-top border-light">
        <div className="container-lg">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-tag" style={{ backgroundColor: "#EAF5F0", color: "#2D6A4F", border: "1px solid rgba(45,106,79,0.15)" }}>
              {language === "en" ? "Interactive Point Guides" : "सचित्र अकुप्रेशर गाइड"}
            </span>
            <h2 className="section-title mb-2">
              {language === "en" ? "Acupressure Points Visual Gallery" : "अकुप्रेशर मर्म बिंदु सचित्र गाइड"}
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              {language === "en"
                ? "Locate key somatic centers of the human body. Click on any card below to launch the Interactive Point Explorer and inspect therapeutic effects."
                : "मानव शरीर के प्रमुख प्राण मर्म केंद्रों को चित्रों द्वारा समझें। नीचे किसी भी कार्ड पर क्लिक करके सजीव मर्म खोजक केंद्र सक्रिय करें और उपचार जानें।"}
            </p>
          </div>

          {/* Grid of 3 Premium Interactive Cards (Full Body, Hand Reflex, Foot Reflex) */}
          <div className="row g-4 justify-content-center mb-5" data-aos="fade-up">
            {Object.values(visualCardsData).map((card) => {
              const isSelected = selectedVisualCard === card.id;
              return (
                <div key={card.id} className="col-12 col-md-4">
                  <div 
                    className={`acupressure-visual-card shadow-sm h-100 d-flex flex-column justify-content-between overflow-hidden rounded-4 border ${isSelected ? 'border-success border-2' : 'border-light bg-white'}`}
                    style={{ transition: "all 0.4s ease", transform: isSelected ? "scale(1.02)" : "none", boxShadow: isSelected ? "0 10px 30px rgba(45,106,79,0.15)" : "none" }}
                  >
                    <div>
                      {/* Card Image Cover */}
                      <div className="position-relative overflow-hidden" style={{ height: "200px" }}>
                        <img 
                          src={card.image} 
                          alt={language === "en" ? card.titleEn : card.titleHi} 
                          className="w-100 h-100 object-fit-cover"
                          style={{ transition: "transform 0.6s ease" }}
                          referrerPolicy="no-referrer"
                        />
                        <div className="position-absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 100%)" }} />
                        
                        {/* Upper Badges */}
                        <span 
                          className="position-absolute top-0 right-0 m-3 badge rounded-pill px-3 py-1.5 fw-bold"
                          style={{ backgroundColor: card.color, color: "#fff", fontSize: "0.75rem" }}
                        >
                          {card.points.length} {language === "en" ? "Active Spots" : "सक्रिय बिंदु"}
                        </span>
                      </div>

                      {/* Card Texts */}
                      <div className="p-4">
                        <h3 className="fw-bold text-dark mb-1 h5" style={{ color: "#1B4332" }}>
                          {language === "en" ? card.titleEn : card.titleHi}
                        </h3>
                        <p className="text-success small fw-semibold mb-3">
                          {language === "en" ? card.subtitleEn : card.subtitleHi}
                        </p>
                        
                        {/* Highlights of clinical cure list */}
                        <div className="border-top border-light pt-3">
                          <span className="d-block text-muted xsmall uppercase tracking-wider mb-2"><strong>{language === "en" ? "Key Treatment Areas:" : "मुख्य रोग शमन क्षेत्र:"}</strong></span>
                          <div className="d-flex flex-wrap gap-1.5">
                            {card.points.map((pt, i) => (
                              <span 
                                key={i} 
                                className="badge bg-light text-dark px-2.5 py-1.5 rounded-pill border" 
                                style={{ fontSize: "0.74rem", borderColor: "rgba(0,0,0,0.06)" }}
                              >
                                {language === "en" ? pt.nameEn.split(" - ")[0].split(" (")[0] : pt.nameHi.split(" - ")[0].split(" (")[0]}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Button */}
                    <div className="px-4 pb-4 bg-transparent border-0">
                      <button 
                        onClick={() => {
                          setSelectedVisualCard(card.id);
                          setSelectedVisualPointIndex(0);
                          // Auto scroll to explorer
                          setTimeout(() => {
                            document.getElementById("acupressure-live-explorer-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
                          }, 100);
                        }}
                        className={`btn w-100 rounded-pill fw-bold py-2 ${isSelected ? 'btn-success' : 'btn-outline-success'}`}
                        style={{ backgroundColor: isSelected ? card.color : "transparent", borderColor: card.color, color: isSelected ? "#fff" : card.color }}
                        aria-label={`Explore ${card.titleEn}`}
                      >
                        {isSelected 
                          ? (language === "en" ? "Active Explorer" : "मर्म शोधक सक्रिय")
                          : (language === "en" ? "Explore Interactive Map" : "मर्म चार्ट खोलें")
                        } <ArrowRight size={16} className="ms-1" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Live Point Explorer Panel (Visible when a card is selected) */}
          {selectedVisualCard && (
            <div 
              id="acupressure-live-explorer-panel" 
              className="bg-white rounded-5 border shadow-lg overflow-hidden p-4 p-md-5" 
              data-aos="zoom-in"
              style={{ transition: "all 0.5s ease" }}
            >
              {/* Explorer Header */}
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-5 pb-4 border-bottom border-light">
                <div>
                  <span className="badge bg-success-subtle text-success border border-success-subtle mb-2 px-3 py-1 rounded-pill" style={{ backgroundColor: "#EAF5F0", color: "#2D6A4F" }}>
                    ⭐ {language === "en" ? "Interactive Somatic Canvas" : "सजीव यंत्रवत मर्म संवेदक"}
                  </span>
                  <h3 className="fw-extrabold text-dark h4 mb-1">
                    {language === "en" ? visualCardsData[selectedVisualCard].titleEn : visualCardsData[selectedVisualCard].titleHi}
                  </h3>
                  <p className="text-secondary small mb-0">
                    {language === "en" ? "Click on the glowing nodes directly on the image to view acupressure action recipes." : "चित्र में चमकते बिंदुओं पर क्लिक करके देखें कि दबाव कैसे देना है और कौन सा रोग ठीक होगा।"}
                  </p>
                </div>
                <div className="d-flex gap-2">
                  <button 
                    onClick={() => {
                      setSelectedVisualCard(null);
                    }}
                    className="btn btn-light rounded-pill px-4 py-2 border fw-bold text-muted"
                  >
                    ✕ {language === "en" ? "Close Explorer" : "मैप बंद करें"}
                  </button>
                  <Link 
                    to="/contact" 
                    className="btn btn-success rounded-pill px-4 py-2 fw-bold"
                    style={{ backgroundColor: "#2D6A4F", border: "none" }}
                  >
                    📞 {language === "en" ? "Book Healer Visit" : "घरेलू उपचार परामर्श"}
                  </Link>
                </div>
              </div>

              {/* Main Explorer Dual Column */}
              <div className="row g-5 align-items-stretch">
                {/* Column 1: The Interactive Image Hub */}
                <div className="col-12 col-md-5 d-flex align-items-center justify-content-center">
                  <div 
                    className="position-relative rounded-4 border shadow overflow-hidden w-100 bg-dark animate-fade-in"
                    style={{ 
                      maxWidth: "380px", 
                      aspectRatio: "1/1.2",
                      border: `2px solid ${visualCardsData[selectedVisualCard].color}33`,
                      boxShadow: `0 10px 30px ${visualCardsData[selectedVisualCard].color}15`
                    }}
                  >
                    {/* Dark tinted canvas background with the high-quality image */}
                    <img 
                      src={visualCardsData[selectedVisualCard].image} 
                      alt="Reflexology backdrop" 
                      className="w-100 h-100 object-fit-cover opacity-60"
                      style={{ 
                        filter: "brightness(0.65) contrast(1.1)",
                        transform: (selectedVisualPointIndex !== null && visualCardsData[selectedVisualCard]?.points[selectedVisualPointIndex])
                          ? (() => {
                              const pt = visualCardsData[selectedVisualCard].points[selectedVisualPointIndex];
                              const topVal = parseFloat(pt.coordinate.top) || 50;
                              const leftVal = parseFloat(pt.coordinate.left) || 50;
                              const xMove = (50 - leftVal) * 0.4;
                              const yMove = (50 - topVal) * 0.4;
                              return `scale(1.5) translate(${xMove}%, ${yMove}%)`;
                            })()
                          : "scale(1)",
                        transformOrigin: "center center",
                        transition: "transform 0.7s cubic-bezier(0.25, 1, 0.5, 1)"
                      }}
                      referrerPolicy="no-referrer"
                    />

                    {/* Laser radial energy overlay */}
                    <div 
                      className="position-absolute inset-0 pointer-events-none" 
                      style={{ 
                        background: `radial-gradient(circle at center, transparent 30%, rgba(10,25,18,0.95) 100%)` 
                      }} 
                    />

                    {/* Hotspot Pins Layer */}
                    {visualCardsData[selectedVisualCard].points.map((pt, i) => {
                      const isActive = selectedVisualPointIndex === i;
                      return (
                        <button
                          key={i}
                          onClick={() => setSelectedVisualPointIndex(i)}
                          className="position-absolute d-flex align-items-center justify-content-center rounded-circle"
                          style={{
                            top: pt.coordinate.top,
                            left: pt.coordinate.left,
                            transform: "translate(-50%, -50%)",
                            width: "36px",
                            height: "36px",
                            backgroundColor: isActive ? "#ffffff" : visualCardsData[selectedVisualCard].color,
                            color: isActive ? visualCardsData[selectedVisualCard].color : "#ffffff",
                            border: `3px solid ${isActive ? visualCardsData[selectedVisualCard].color : "#ffffff"}`,
                            boxShadow: isActive ? `0 0 30px #ffffff` : `0 0 15px currentColor`,
                            zIndex: isActive ? 10 : 5,
                            transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
                          }}
                          title={language === "en" ? pt.nameEn : pt.nameHi}
                          aria-label={`Hotspot point ${i + 1}`}
                        >
                          <span className="fw-black" style={{ fontSize: "0.75rem" }}>{i + 1}</span>
                          <span 
                            className="position-absolute rounded-circle pointer-events-none"
                            style={{
                              inset: "-6px",
                              border: "1.5px solid currentColor",
                              opacity: isActive ? 0.9 : 0.4,
                              animation: "reflexPulseWave 2s infinite linear"
                            }}
                          />
                        </button>
                      );
                    })}

                    {/* Bottom Label Banner */}
                    <div className="position-absolute bottom-0 inset-x-0 bg-black bg-opacity-75 text-center py-2 text-uppercase font-monospace tracking-widest text-light" style={{ fontSize: "0.68rem", zIndex: 12 }}>
                      {language === "en" ? "Interactive Hotspots Active" : "सक्रिय दबाव बिंदु संवेदक"}
                    </div>
                  </div>
                </div>

                {/* Column 2: Diagnostic Prescription Remedy Card */}
                <div className="col-12 col-md-7">
                  <div 
                    className="h-100 rounded-4 p-4 d-flex flex-column justify-content-between border border-light" 
                    style={{ 
                      background: "linear-gradient(145deg, #fcfcf9 0%, #f5f1e8 100%)",
                      minHeight: "360px"
                    }}
                  >
                    <div>
                      {/* Subtitle badge with point count */}
                      <div className="d-flex align-items-center gap-2 mb-3">
                        <span 
                          className="badge text-white px-3 py-1.5 rounded"
                          style={{ backgroundColor: visualCardsData[selectedVisualCard].color, fontSize: "0.75rem" }}
                        >
                          {language === "en" ? `Spot #${selectedVisualPointIndex + 1}` : `बिंदु संख्या #${selectedVisualPointIndex + 1}`}
                        </span>
                        <span className="text-secondary small fw-bold font-monospace">
                          {language === "en" ? "Somatic Nerve Meridian" : "नाड़ी प्राण प्रवाह संरेखण"}
                        </span>
                      </div>

                      {/* Point Name Heading */}
                      <h4 className="fw-bold text-dark mb-4" style={{ color: "#1B4332", fontSize: "1.55rem" }}>
                        {language === "en" 
                          ? visualCardsData[selectedVisualCard].points[selectedVisualPointIndex].nameEn 
                          : visualCardsData[selectedVisualCard].points[selectedVisualPointIndex].nameHi
                        }
                      </h4>

                      {/* Grid block for Cures En and How to Press En */}
                      <div className="row g-4 mb-4 animate-fade-in">
                        <div className="col-12 col-sm-6">
                          <div className="bg-white p-3 rounded-4 border border-light shadow-sm h-100">
                            <span className="d-block text-danger xsmall uppercase tracking-wider mb-2">
                              <strong>🎯 {language === "en" ? "Therapeutic Targets:" : "निवारक मुख्य रोग:"}</strong>
                            </span>
                            <p className="small text-dark mb-0 fw-semibold leading-relaxed">
                              {language === "en" 
                                ? visualCardsData[selectedVisualCard].points[selectedVisualPointIndex].curesEn 
                                : visualCardsData[selectedVisualCard].points[selectedVisualPointIndex].curesHi
                              }
                            </p>
                          </div>
                        </div>

                        <div className="col-12 col-sm-6">
                          <div className="p-3 rounded-4 border shadow-sm h-100" style={{ backgroundColor: "#EAF5F0", borderColor: "rgba(45,106,79,0.12)" }}>
                            <span className="d-block text-success xsmall uppercase tracking-wider mb-2">
                              <strong>⚡ {language === "en" ? "Stimulation Recipe:" : "दबाव व उपचार विधि:"}</strong>
                            </span>
                            <p className="small text-dark mb-0 fw-bold leading-relaxed" style={{ color: "#1B4332" }}>
                              {language === "en" 
                                ? visualCardsData[selectedVisualCard].points[selectedVisualPointIndex].actionEn 
                                : visualCardsData[selectedVisualCard].points[selectedVisualPointIndex].actionHi
                              }
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mb-2">
                        <span className="d-block text-muted xsmall uppercase tracking-wider mb-1">
                          <strong>{language === "en" ? "Somatic Diagnosis Note:" : "सचित्र नैदानिक मर्म टिप्पणी:"}</strong>
                        </span>
                        <p className="text-secondary small mb-0 lh-lg">
                          {language === "en"
                            ? "Acupressure works on the principle of reflex energy channels. Regular daily stimulation of these nodes stimulates targeted neurological responses and dissolves crystallized local toxins instantly."
                            : "अकुप्रेशर जैविक रिफ्लेक्सोलॉजी प्रणालियों पर काम करता है। दिन में केवल २ मिनट इन बिंदुओं को सक्रिय करके आप अंगों में नया रक्त प्रवाह और ऑक्सीजन संचरण सुनिश्चित कर सकते हैं।"}
                        </p>
                      </div>
                    </div>

                    {/* Call to action at card bottom */}
                    <div className="border-top border-light pt-4 mt-4 d-flex justify-content-between align-items-center flex-wrap gap-3">
                      <span className="text-muted small">
                        {language === "en" ? "Discover severe organ pain diagnostics." : "गंभीर रोगों की दवा-मुक्त मुक्ति का वैज्ञानिक उपचार।"}
                      </span>
                      <Link to="/contact" className="btn btn-success btn-sm rounded-pill px-4 py-2 fw-semibold" style={{ backgroundColor: "#2D6A4F", border: "none" }}>
                        {language === "en" ? "Consult on Call" : "निःशुल्क फोन परामर्श लें"}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. SERVICES PREVIEW WITH LUXURY PICTURE HEADERS */}
      <section id="featured-treatments-preview" className="section-padding" style={{ backgroundColor: "#F9FAF9" }}>
        <div className="container-lg">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-tag">{t("services")}</span>
            <h2 className="section-title mb-2">Featured Core Treatments</h2>
            <p className="text-muted">Explore our ancient therapeutic sciences and computerized machines</p>
          </div>

          <div className="row g-4 mb-4">
            {featuredServices.map((service, idx) => (
              <div key={service.id || idx} className="col-12 col-md-4" data-aos="zoom-in" data-aos-delay={idx * 150}>
                <div className="premium-card p-0 overflow-hidden">
                  <div className="featured-service-img-header">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="featured-service-img" 
                    />
                    <span className="service-badge">
                      {service.type === 'therapy' ? (language === "en" ? "Therapy" : "उपचार") : (language === "en" ? "Machine" : "मशीन")}
                    </span>
                  </div>
                  
                  <div className="premium-card-body d-flex flex-column justify-content-between flex-grow-1">
                    <div>
                      <h4 className="card-title mt-2">{service.title}</h4>
                      <p className="text-muted small text-truncate-3 mb-3">{service.description}</p>
                      
                      <ul className="list-unstyled mb-4 small text-secondary">
                        {service.benefits?.slice(0, 2).map((b, i) => (
                          <li key={i} className="mb-1 d-flex gap-2">
                            <span className="text-success fw-bold">•</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link to="/services" className="text-success fw-bold text-decoration-none small d-flex align-items-center mt-2">
                      {language === "en" ? "Learn Clinical Protocol" : "चिकित्सा प्रक्रिया जानें"} <ArrowRight size={14} className="ms-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5" data-aos="fade-up">
            <Link to="/services" className="btn btn-success rounded-pill px-5 py-2 fw-semibold" style={{ backgroundColor: "#2D6A4F" }}>
              {t("all_services")}
            </Link>
          </div>
        </div>
      </section>

      {/* 5B. CLINIC'S STEP-BY-STEP DIAGNOSTIC & RECOVERY PATHWAY (New high-value section added) */}
      <section id="healing-process-timeline" className="section-padding bg-white border-top border-light">
        <div className="container-lg">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-tag">{language === "en" ? "How We Care" : "उपचार प्रणाली"}</span>
            <h2 className="section-title mb-2">
              {language === "en" ? "Your 4-Step Recovery Pathway" : "आपकी स्वास्थ्य स्वास्थ्य सुधार यात्रा"}
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              {language === "en"
                ? "Every disease is mapped and targeted under full clinical observation to treat root causes, avoiding side-effects."
                : "हम रोगों के लक्षणों को दबाने के बजाय बीमारी की जड़ को पकड़ने के लिए एक व्यवस्थित वैज्ञानिक प्रक्रिया का पालन करते हैं।"}
            </p>
          </div>

          <div className="process-stepper-row" data-aos="fade-up">
            {/* Step 1 */}
            <div className="position-relative">
              <div className="process-step-premium">
                <span className="process-number-badge">01</span>
                <span className="text-success fw-bold uppercase xsmall tracking-widest d-block mb-2 text-uppercase">Step One / चरण १</span>
                <h5 className="fw-bold text-dark mb-3">
                  {language === "en" ? "Aculife Hand Screening" : "एक्यूलाइफ निदान स्कैन"}
                </h5>
                <p className="text-muted small mb-0 lh-relaxed">
                  {language === "en" 
                    ? "Bio-magnetic frequency probe locates weak systemic organ zones via precise hand acupuncture meridians within minutes."
                    : "प्रमुख जैविक अंगों के स्वास्थ्य एवं जकड़न का आकलन करने के लिए हथेली के संवेदनशील रिफ्लेक्स बिंदुओं पर विद्युत-चुंबकीय जांच की जाती है।"}
                </p>
              </div>
              <div className="wellness-process-connector"></div>
            </div>

            {/* Step 2 */}
            <div className="position-relative">
              <div className="process-step-premium">
                <span className="process-number-badge">02</span>
                <span className="text-success fw-bold uppercase xsmall tracking-widest d-block mb-2 text-uppercase">Step Two / चरण २</span>
                <h5 className="fw-bold text-dark mb-3">
                  {language === "en" ? "Aura Energy Mapping" : "आभा मंडल एवं ऊर्जा विश्लेषण"}
                </h5>
                <p className="text-muted small mb-0 lh-relaxed">
                  {language === "en" 
                    ? "Checking stress accumulations across the seven electromagnetic chakra vortexes to isolate metaphysical blocks."
                    : "मानसिक अशांति एवं शारीरिक रोग के कारणों को उजागर करने के लिए सप्त चक्रों और आभा मंडल के अवरोधों का मूल्यांकन किया जाता है।"}
                </p>
              </div>
              <div className="wellness-process-connector"></div>
            </div>

            {/* Step 3 */}
            <div className="position-relative">
              <div className="process-step-premium">
                <span className="process-number-badge">03</span>
                <span className="text-success fw-bold uppercase xsmall tracking-widest d-block mb-2 text-uppercase">Step Three / चरण ३</span>
                <h5 className="fw-bold text-dark mb-3">
                  {language === "en" ? "Custom Reflex Triggering" : "सटीक थेरेपी आयोजन"}
                </h5>
                <p className="text-muted small mb-0 lh-relaxed">
                  {language === "en" 
                    ? "Applying combined ancient Marma junction manipulation, Reiki energy flow, and micro-stimulation auricular treatments."
                    : "प्राचीन मरम बिंदु दबाव, रेकी सकारात्मक कॉस्मिक प्राण ऊर्जा संचार एवं कर्ण एक्यूप्रेशर द्वारा अवरुद्ध नस-नाड़ियों को सक्रिय करते हैं।"}
                </p>
              </div>
              <div className="wellness-process-connector"></div>
            </div>

            {/* Step 4 */}
            <div className="position-relative">
              <div className="process-step-premium">
                <span className="process-number-badge">04</span>
                <span className="text-success fw-bold uppercase xsmall tracking-widest d-block mb-2 text-uppercase">Step Four / चरण ४</span>
                <h5 className="fw-bold text-dark mb-3">
                  {language === "en" ? "Bio-Circulatory Boost" : "रक्त परिसंचरण गतिशीलता"}
                </h5>
                <p className="text-muted small mb-0 lh-relaxed">
                  {language === "en" 
                    ? "Utilizing high-end BCM vortex vibration and foot reflex stimulators to flush lactic toxins and maximize cellular oxygen."
                    : "अंतिम स्तर पर बीसीएम (BCM) मशीन के सुरक्षित हाई-फ्रीक्वेंसी कंपन द्वारा रक्त की गतिशीलता एवं ऑक्सीजन का प्रवाह सुचारू किया जाता है।"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIAL PANEL SECTION */}
      {testimonials.length > 0 && (
        <section id="testimonials-panel" className="section-padding bg-light">
          <div className="container-lg">
            <div className="text-center mb-5" data-aos="fade-up">
              <span className="section-tag">{t("testimonials_title")}</span>
              <h2 className="section-title mb-2">Patient Transformations</h2>
            </div>

            <div className="test-slider-wrapper" data-aos="zoom-in">
              <div className="test-slide text-center p-4 p-md-5">
                <Quote className="quote-symbol" />
                <p className="test-review mb-4">"{testimonials[currentTestimonial]?.review}"</p>
                <h5 className="test-author">{testimonials[currentTestimonial]?.name}</h5>
                <span className="test-role">{testimonials[currentTestimonial]?.role}</span>
              </div>

              {/* Navigation dots for Testimonials */}
              <div className="slider-dots d-flex justify-content-center mt-4">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className="slider-dot"
                    style={{ backgroundColor: index === currentTestimonial ? "#2D6A4F" : "#CBD5E1" }}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. GALLERY SNEAK-PEEK */}
      <section id="gallery-sneak-peek" className="section-padding bg-white">
        <div className="container-lg">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-tag">{t("gallery")}</span>
            <h2 className="section-title mb-2">{t("gallery_preview_title")}</h2>
          </div>

          <div className="row g-3">
            {gallerySample.map((item, idx) => (
              <div key={item.id || idx} className="col-12 col-sm-6 col-md-4" data-aos="fade-up" data-aos-delay={idx * 100}>
                <div className="position-relative overflow-hidden rounded-3 shadow-sm-soft item-hover-scale" style={{ height: "230px" }}>
                  <img src={item.image} alt="Clinics Treatment" className="w-100 h-100 object-fit-cover transition-all" />
                  <div className="position-absolute bottom-0 start-0 w-100 bg-dark bg-opacity-75 p-2 px-3 text-white small text-center">
                    {item.title[language] || item.title["en"]}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5" data-aos="fade-up">
            <Link to="/gallery" className="btn btn-outline-success rounded-pill px-5 py-2 fw-semibold" style={{ color: "#2D6A4F", borderColor: "#2D6A4F" }}>
              {t("view_all_gallery")}
            </Link>
          </div>
        </div>
      </section>

      {/* 8. LUXURY CTA BANNER (Upgraded premium look) */}
      <section id="call-to-action-banner" className="container-lg my-5 py-2">
        <div className="luxury-overlay-forest text-center" data-aos="zoom-in">
          <div className="luxury-gold-shimmer"></div>
          <div className="max-w-2xl mx-auto position-relative z-3">
            <h2 className="fw-bold mb-3 text-white" style={{ fontSize: "2.5rem", lineHeight: "1.25", textShadow: "0 2px 10px rgba(0,0,0,0.3)", color: "#FFFFFF" }}>
              {t("cta_banner_title")}
            </h2>
            <p className="opacity-90 mb-4 px-2" style={{ color: "#D8F3DC", fontSize: "1.1rem" }}>
              {t("cta_banner_sub")}
            </p>
            <div className="d-flex justify-content-center gap-2">
              <Link to="/contact" className="btn btn-light rounded-pill px-5 py-3 fw-bold text-success text-uppercase shadow-md" style={{ color: "#1B4332" }}>
                {t("book_now")}
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
