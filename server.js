import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // 1. --- DYNAMIC API DATA ---

  // Hero Slider Data
  const heroSlider = {
    en: [
      {
        id: 1,
        title: "Healing Through Acupressure & Natural Therapy",
        subtitle:
          "Experience holistic healing, deep relaxation, and drug-free therapeutic wellness.",
        image: "/images/photo-1544367567-0f2fcb009e0b.jpg",
        ctaText: "Book Appointment",
        ctaLink: "/contact",
      },
      {
        id: 2,
        title: "Reiki Energy & Seven Chakra Balancing",
        subtitle:
          "Harmonize your life force energy to release stress, anxiety, and physical suffering.",
        image: "/images/photo-1506126613408-eca07ce68773.jpg",
        ctaText: "Explore Services",
        ctaLink: "/services",
      },
      {
        id: 3,
        title: "Modern Diagnostic & Healing Technology",
        subtitle:
          "Using Aculife, BCM Blood Circulation Massagers, and Auricular Stimulator Machines.",
        image: "/images/photo-1519823551278-64ac92734fb1.jpg",
        ctaText: "See Our Machines",
        ctaLink: "/services",
      },
    ],
    hi: [
      {
        id: 1,
        title: "एक्यूप्रेशर और प्राकृतिक चिकित्सा द्वारा उपचार",
        subtitle:
          "प्राकृतिक चिकित्सा, गहरे विश्राम और बिना दवा के स्वास्थ्य लाभ का अनुभव करें।",
        image: "/images/photo-1544367567-0f2fcb009e0b.jpg",
        ctaText: "अपॉइंटमेंट लें",
        ctaLink: "/contact",
      },
      {
        id: 2,
        title: "रेकी हीलिंग और सात चक्र संतुलन",
        subtitle:
          "तनाव, चिंता और शारीरिक कष्टों को दूर करने के लिए अपनी प्राण ऊर्जा को संतुलित करें।",
        image: "/images/photo-1506126613408-eca07ce68773.jpg",
        ctaText: "सेवाएं देखें",
        ctaLink: "/services",
      },
      {
        id: 3,
        title: "आधुनिक डायग्नोस्टिक और थेरेपी मशीनें",
        subtitle:
          "एक्यूलाइफ, बीसीएम ब्लड सर्कुलेशन मसाजर और ओरिकुलर उत्तेजक मशीनों का उपयोग।",
        image: "/images/photo-1519823551278-64ac92734fb1.jpg",
        ctaText: "हमारी मशीनें देखें",
        ctaLink: "/services",
      },
    ],
  };

  // Doctor Information (Multiple Healers)
  const doctorInfo = {
    en: [
      {
        id: 1,
        name: "Dr. Dharmnath Kumar",
        title: "Senior Acupressure Physician & Wellness Consultant",
        image: "/images/photo-1622253692010-333f2da6031d.jpg",
        qualification:
          "B.A.M.S (Alt. Med), Certified Acupressure & Reiki Grandmaster",
        experience: "15+ Years of Clinical Healing Experience",
        specialization:
          "Acupressure, Reiki Chakra Healing, Marma & Auricular Therapy",
        description:
          "Dr. Dharmnath Kumar is a highly dedicated wellness practitioner specializing in non-invasive, drug-free diagnostic and therapeutic healing sciences. Leveraging a fine integration of ancient Ayurvedic Marma points and state-of-the-art diagnostic electro-stimulating instruments, he has helped thousands of patients overcome chronic pains, cervical issues, joint disorders, and digestive complications safely and naturally.",
      },
      {
        id: 2,
        name: "Dr. Neelam Kumari",
        title: "Clinical Acupressure Expert & Lifestyle Coach",
        image: "/images/photo-1594824813573-246434de83fb.jpg",
        qualification: "DNYS, Certified Holistic Therapist",
        experience: "10+ Years of Therapeutic Practice",
        specialization:
          "Auricular Diagnosis, Pediatric Acupressure & Female Energy Balance",
        description:
          "Dr. Neelam Kumari is an expert in natural life therapies, focusing on female endocrine, stress, and nervous comfort. She designs tailored physical alignment protocols, combining ear acupressure triggers with guided meditation to restore deep homeostasis.",
      },
      {
        id: 3,
        name: "Aacharya Prem Prakash",
        title: "Reiki Grandmaster & Spiritual Energy Healer",
        image: "/images/photo-1566492031773-4f4e44671857.jpg",
        qualification:
          "Master Reiki Initiated (Lhasa Systems), Aura Specialist",
        experience: "20+ Years of Energy Transmutation",
        specialization:
          "Pranic Healing, Seven Chakra Activation, Aura Cleansing",
        description:
          "Aacharya Prem Prakash conducts the center's advanced Aura auditing and spiritual energy alignment circles. His rare capacity in reading electromagnetic bio-energy states helps clear deep psychological and emotional blocks.",
      },
      {
        id: 4,
        name: "Dr. Kiran Pant",
        title: "Senior Chronic Pain Specialist",
        image: "/images/photo-1559839734-2b71ea197ec2.jpg",
        qualification: "B.A.M.S, Advanced Dip. Acupressure",
        experience: "12+ Years Clinical Practice",
        specialization:
          "Slip Disc, Chronic Migraine & Spinal Alignment Protocols",
        description:
          "Dr. Kiran Pant is renowned for rehabilitating severe back, neck, and knee ailments without resorting to surgical procedures. Her personalized acupressure meridian treatment maps help patients regain optimal joint flexibility.",
      },
      {
        id: 5,
        name: "Dr. Rajesh Joshi",
        title: "Naturopathy Expert & Bio-Vibration Consultant",
        image: "/images/photo-1612349317150-e413f6a5b16d.jpg",
        qualification: "NDDY, Certified Reflexology Specialist",
        experience: "8+ Years Holistic Healing",
        specialization: "Foot Reflexology, BCM Therapy, Digestive Disorders",
        description:
          "Dr. Rajesh Joshi designs synergistic protocols linking mechanical bio-vibrations with specific foot reflex nodes. His treatments are highly effective in chronic gastric relief, diabetic nerve stimulation, and circulatory comfort.",
      },
    ],
    hi: [
      {
        id: 1,
        name: "डॉ. धर्मनाथ कुमार",
        title: "वरिष्ठ एक्यूप्रेशर चिकित्सक एवं वेलनेस सलाहकार",
        image: "/images/photo-1622253692010-333f2da6031d.jpg",
        qualification:
          "बी.ए.एम.एस (ए.एम), प्रमाणित एक्यूप्रेशर एवं रेकी ग्रैंडमास्टर",
        experience: "15+ वर्षों का नैदानिक चिकित्सा अनुभव",
        specialization:
          "एक्यूप्रेशर, रेकी चक्र संतुलन, मरम और ओरिकुलर चिकित्सा",
        description:
          "डॉ. धर्मनाथ कुमार एक समर्पित वेलनेस चिकित्सक हैं, जो प्राकृतिक, गैर-आक्रामक और बिना दवा के उपचार विज्ञान में विशेषज्ञता रखते हैं। प्राचीन आयुर्वेदिक मरम बिंदुओं और आधुनिक डायग्नोस्टिक विद्युत-उत्तेजक उपकरणों के बेहतरीन समन्वय से, उन्होंने हजारों मरीजों को पुराने दर्द, सर्वाइकल, जोड़ों के विकार और पाचन संबंधी जटिलताओं से सुरक्षित और प्राकृतिक रूप से मुक्ति दिलाई है।",
      },
      {
        id: 2,
        name: "डॉ. नीलम कुमारी",
        title: "क्लिनिकल एक्यूप्रेशर विशेषज्ञ एवं लाइफस्टाइल कोच",
        image: "/images/photo-1594824813573-246434de83fb.jpg",
        qualification: "डी.एन.वाई.एस, प्रमाणित समग्र चिकित्सक",
        experience: "10+ वर्षों का चिकित्सीय अभ्यास",
        specialization:
          "ओरिकुलर निदान, बाल चिकित्सा एक्यूप्रेशर और महिला ऊर्जा संतुलन",
        description:
          "डॉ. नीलम कुमारी प्राकृतिक जीवन उपचार और महिला अंतःस्रावी तनाव संतुलन में विशेषज्ञ हैं। वह होमियोस्टैसिस को बहाल करने के लिए निर्देशित ध्यान के साथ कान एक्यूप्रेशर ट्रिगर्स को मिलाकर व्यक्तिगत शारीरिक संरेखण प्रोटोकॉल तैयार करती हैं।",
      },
      {
        id: 3,
        name: "आचार्य प्रेम प्रकाश",
        title: "मुख्य रेकी ग्रैंडमास्टर एवं आध्यात्मिक ऊर्जा हीलर",
        image: "/images/photo-1566492031773-4f4e44671857.jpg",
        qualification: "मास्टर रेकी इनिशिएटेड (ल्हासा), ऑरा विशेषज्ञ",
        experience: "20+ वर्षों का आध्यात्मिक ऊर्जा संचरण अनुभव",
        specialization: "प्राण चिकित्सा, सात चक्र सक्रियण, ऑरा शोधन",
        description:
          "आचार्य प्रेम प्रकाश केंद्र के ऑरा ऑडिटिंग और आध्यात्मिक हीलिंग सत्रों का संचालन करते हैं। विद्युत चुंबकीय जैव-ऊर्जा स्तर की पहचान करने में उनकी गहरी क्षमता गहरे शारीरिक और मानसिक अवरोधों को दूर करने में सहायता करती है।",
      },
      {
        id: 4,
        name: "डॉ. किरण पंत",
        title: "वरिष्ठ पुराने दर्द निवारक विशेषज्ञ",
        image: "/images/photo-1559839734-2b71ea197ec2.jpg",
        qualification: "बी.ए.एम.एस, एडवांस्ड डिप्लोमा एक्यूप्रेशर",
        experience: "12+ वर्षों का सक्रिय चिकित्सा अनुभव",
        specialization: "स्लिप डिस्क, पुराना आधासीसी व रीढ़ की हड्डी संरेखण",
        description:
          "डॉ. किरण पंत गंभीर पीठ दर्द, गर्दन व घुटने के पुराने दर्दों से बिना सर्जरी के छुटकारा दिलाने के लिए जानी जाती हैं। उनका व्यक्तिगत मेरिडियन चार्ट मरीज़ के शरीर की प्राकृतिक गतिशीलता को दोबारा बहाल करता है।",
      },
      {
        id: 5,
        name: "डॉ. राजेश जोशी",
        title: "प्राकृतिक चिकित्सा एवं बायो-वाइब्रेशन विशेषज्ञ",
        image: "/images/photo-1612349317150-e413f6a5b16d.jpg",
        qualification: "एन.डी.डी.वाई, प्रमाणित रिफ्लेक्सोलॉजी विशेषज्ञ",
        experience: "8+ वर्षों का समग्र चिकित्सा अनुभव",
        specialization: "पाद रिफ्लेक्सोलॉजी, बीसीएम थेरेपी, पाचन विकार",
        description:
          "डॉ. राजेश जोशी हथेली व पैर के संवेदनशील रिफ्लेक्स पॉइंट्स और बीसीएम मशीन के सुरक्षित कंपनों का समन्वय कराकर इलाज करते हैं, जिससे पाचन विकार, मधुमेह जनित नस कमजोरी और रक्त संचार सामान्य करने में प्रभावी परिणाम मिलते हैं।",
      },
    ],
  };

  // Services Directory (Traditional Therapies & Modern Machines)
  const services = {
    en: [
      {
        id: 1,
        type: "therapy",
        title: "Acupressure Therapy",
        image: "/images/photo-1519823551278-64ac92734fb1.jpg",
        description:
          "Balancing the continuous flow of life force energy by applying precise pressure to vital physical meridian points. Relieves distress and restores systemic balance.",
        benefits: [
          "Balances bodily vital energies",
          "Relieves persistent muscular pain",
          "Detoxifies metabolic pathways",
        ],
      },
      {
        id: 2,
        type: "therapy",
        title: "Electro Acupuncture",
        image: "/images/photo-1600334129128-685c5582fd35.jpg",
        description:
          "Modernized therapeutic system applying mild electric micro-stimulation to acupuncture points to ease neural blockages, inflammation, and chronic aches.",
        benefits: [
          "Fast relief from nervous tension",
          "Soothes joints and vertebrae pain",
          "Stimulates cellular rejuvenation",
        ],
      },
      {
        id: 3,
        type: "therapy",
        title: "Auricular Therapy",
        image: "/images/photo-1512290923902-8a9f81dc236c.jpg",
        description:
          "A microsystem science treating physiological and organ disturbances by stimulating specific reflex zones of the external ear (analogous to an inverted fetus).",
        benefits: [
          "Exceptional for pain management",
          "Cures insomnia and stress",
          "Supports addiction recovery",
        ],
      },
      {
        id: 4,
        type: "therapy",
        title: "Reiki Energy Healing",
        image: "/images/photo-1600334089648-b0d9d3028eb2.jpg",
        description:
          "Divine channeling of cosmic life force energy to clear spiritual blocks and harmonize seventy thousand energy channels (nadis) across your subtle body.",
        benefits: [
          "Deep mental relaxation",
          "Unlocks emotional blocks",
          "Amplifies natural self-healing",
        ],
      },
      {
        id: 5,
        type: "therapy",
        title: "Aura Scanning / Bio-Energy Audit",
        image: "/images/photo-1515378791036-0648a3ef77b2.jpg",
        description:
          "Advanced non-invasive electromagnetic scanning to evaluate the aura field, spot early stress blockages, and draft proactive remedial protocols.",
        benefits: [
          "Identifies underlying health risks",
          "Evaluates energetic vitality",
          "Guides accurate therapy mapping",
        ],
      },
      {
        id: 6,
        type: "therapy",
        title: "Marma Ayurvedic Therapy",
        image: "/images/photo-1544367567-0f2fcb009e0b.jpg",
        description:
          "Manipulation of the 107 divine Marma junctions of prana (vital force) located at muscle, vein, ligament, bone, and joint junctions to stimulate organ health.",
        benefits: [
          "Releases stagnant somatic energy",
          "Enhances nervous system conductivity",
          "Fortifies immunity and vitality",
        ],
      },
      {
        id: 7,
        type: "machine",
        title: "Acu Life Machine Treatment",
        image: "/images/photo-1581091226825-a6a2a5aee158.jpg",
        description:
          "An advanced electro-acupressure health device designed to locate precise hand acupuncture points, stimulate internal organs, and relieve acute pain.",
        benefits: [
          "Combines acupressure with electro-stim",
          "Soothes migraines, cervical pains",
          "Improves autonomic functions",
        ],
      },
      {
        id: 8,
        type: "machine",
        title: "Foot Massager Therapy",
        image: "/images/photo-1675159364615-38e1f6b62282.jpg",
        description:
          "Targeted thermal reflex zone foot stimulation to clear stagnant blood and energy pools from lower limbs, relieving tired muscles and systemic insomnia.",
        benefits: [
          "Reenergizes fatigued, stiff legs",
          "Boosts cardiovascular microcirculation",
          "Eases sensory sleep issues",
        ],
      },
      {
        id: 9,
        type: "machine",
        title: "Full Body Massage Machine",
        image: "/images/photo-1596464716127-f2a82984de30.jpg",
        description:
          "Multidimensional pneumatic dynamic somatic compression to release widespread vertebral muscle spasms, neck strains, and overall physical fatigue.",
        benefits: [
          "Eases profound upper/lower back stiffness",
          "Relieves everyday occupational stress",
          "Maintains skeletal flexibility",
        ],
      },
      {
        id: 10,
        type: "machine",
        title: "BCM (Blood Circulation Massager)",
        image: "/images/photo-1518495973542-4542c06a5843.jpg",
        description:
          "High-frequency vortex vibration machine designed to generate heat and enhance blood wellness throughout body organs, accelerating cellulite metabolism.",
        benefits: [
          "Burns core body visceral fat layers",
          "Optimizes cellular oxygen absorption",
          "Aids systemic diabetic & arthritis flow",
        ],
      },
    ],
    hi: [
      {
        id: 1,
        type: "therapy",
        title: "एक्यूप्रेशर थेरेपी (Acupressure)",
        image: "/images/photo-1519823551278-64ac92734fb1.jpg",
        description:
          "प्राण ऊर्जा के निरंतर प्रवाह को संतुलित करने के लिए महत्वपूर्ण मेरिडियन बिंदुओं पर सटीक दबाव डालना। शारीरिक दर्द और प्रणालीगत असंतुलन से राहत दिलाता है।",
        benefits: [
          "शारीरिक महत्वपूर्ण ऊर्जाओं को संतुलित करता है",
          "मांसपेशियों के पुराने दर्द से राहत",
          "मेटाबॉलिक टॉक्सिन्स को बाहर निकालता है",
        ],
      },
      {
        id: 2,
        type: "therapy",
        title: "इलेक्ट्रो एक्यूपंक्चर (Electro Acupuncture)",
        image: "/images/photo-1600334129128-685c5582fd35.jpg",
        description:
          "तंत्रिका संबंधी अवरोधों, सूजन और पुराने दर्द को दूर करने के लिए बिंदुओं पर हल्की विद्युत सूक्ष्म-उत्तेजना प्रदान करने वाला आधुनिक चिकित्सा उपचार।",
        benefits: [
          "तंत्रिका तनाव से त्वरित राहत",
          "जोड़ों और रीढ़ के दर्द को शांत करता है",
          "कोशिकाओं के नवीनीकरण को उत्तेजित करता है",
        ],
      },
      {
        id: 3,
        type: "therapy",
        title: "ओरिकुलर थेरेपी (Auricular Therapy)",
        image: "/images/photo-1512290923902-8a9f81dc236c.jpg",
        description:
          "बाहरी कान (उल्टे भ्रूण के आकार के समान) के विशिष्ट रिफ्लेक्स क्षेत्रों को उत्तेजित करके शारीरिक अंगों के विकारों का उपचार करने वाला बेहतरीन विज्ञान।",
        benefits: [
          "दर्द प्रबंधन के लिए असाधारण लाभ",
          "अनिद्रा और तनाव से राहत दिलाता है",
          "नशा मुक्ति में सहायक",
        ],
      },
      {
        id: 4,
        type: "therapy",
        title: "रेकी ऊर्जा हीलिंग (Reiki Healing)",
        image: "/images/photo-1600334089648-b0d9d3028eb2.jpg",
        description:
          "सूक्ष्म शरीर में आध्यात्मिक ब्लॉकों को साफ करने और सत्तर हजार ऊर्जा वाहिनियों (नाड़ियों) को सामंजस्य में लाने के लिए ब्रह्मांडीय प्राण ऊर्जा का प्रवाह करना।",
        benefits: [
          "गहरी मानसिक शांति और शिथिलता",
          "भावनात्मक अवरोधों को मुक्त करता है",
          "प्राकृतिक आत्म-चिकित्सा शक्ति को बढ़ाता है",
        ],
      },
      {
        id: 5,
        type: "therapy",
        title: "ऑरा स्कैनिंग / बायो-एनर्जी ऑडिट",
        image: "/images/photo-1515378791036-0648a3ef77b2.jpg",
        description:
          "ऑरा क्षेत्र का मूल्यांकन करने, तनाव के अवरोधों का शीघ्र पता लगाने और सक्रिय सुधारात्मक उपचार शुरू करने के लिए उन्नत गैर-आक्रामक विद्युत चुंबकीय स्कैनिंग।",
        benefits: [
          "छिपे हुए स्वास्थ्य जोखिमों की पहचान",
          "ऊर्जावान जीवन शक्ति का मूल्यांकन",
          "सटीक उपचार योजना बनाने में सहायक",
        ],
      },
      {
        id: 6,
        type: "therapy",
        title: "मरम आयुर्वेदिक चिकित्सा (Marma Therapy)",
        image: "/images/photo-1544367567-0f2fcb009e0b.jpg",
        description:
          "अंगों के स्वास्थ्य को बढ़ावा देने के लिए मांसपेशियों, शिराओं, लिगामेंट, हड्डियों और जोड़ों के संगम पर स्थित प्राण ऊर्जा के 107 दिव्य मरम बिंदुओं का शास्त्रीय उपचार।",
        benefits: [
          "रुकी हुई शारीरिक ऊर्जा को मुक्त करता है",
          "तंत्रिका तंत्र की कार्यक्षमता को बढ़ाता है",
          "रोग प्रतिरोधक क्षमता और जीवन शक्ति मजबूत करता है",
        ],
      },
      {
        id: 7,
        type: "machine",
        title: "एक्यूलाइफ मशीन उपचार (Acu Life)",
        image: "/images/photo-1581091226825-a6a2a5aee158.jpg",
        description:
          "एक उन्नत इलेक्ट्रो-एक्यूप्रेशर स्वास्थ्य उपकरण जो हाथ के सटीक एक्यूप्रेशर बिंदुओं का पता लगाने, आंतरिक अंगों को सकारात्मक रूप से उत्तेजित करने और तीव्र दर्द को दूर करने में सक्षम है।",
        benefits: [
          "एक्यूप्रेशर और विद्युत-उत्तेजना का संगम",
          "माइग्रेन, सर्वाइकल और गर्दन दर्द ठीक करे",
          "स्वायत्त शारीरिक अंगों की कार्यक्षमता सुधारे",
        ],
      },
      {
        id: 8,
        type: "machine",
        title: "फुट मसाजर थेरेपी (Foot Massage)",
        image: "/images/photo-1675159364615-38e1f6b62282.jpg",
        description:
          "थके हुए अंगों से रुके हुए रक्त प्रवाह को सुचारू करने, थकी हुई मांसपेशियों और अनिद्रा को दूर करने के लिए पैरों के विशिष्ट रिफ्लेक्स क्षेत्रों का आरामदायक उपचार।",
        benefits: [
          "थके व जकड़े हुए पैरों को पुनर्जीवित करे",
          "रक्त परिसंचरण (Microcirculation) बढ़ाए",
          "नींद की गुणवत्ता में सुधार लाता है",
        ],
      },
      {
        id: 9,
        type: "machine",
        title: "फुल बॉडी मसाज मशीन",
        image: "/images/photo-1596464716127-f2a82984de30.jpg",
        description:
          "व्यापक रीढ़ की हड्डी के दर्द, गर्दन के तनाव और सामान्य शारीरिक थकान को दूर करने के लिए बहुआयामी संीड़न और कंपन आधारित मसाज प्रक्रिया।",
        benefits: [
          "पीठ और कमर के दर्द में गहरा आराम",
          "दैनिक व्यावसायिक और मानसिक तनाव से मुक्ति",
          "कंकाल और रीढ़ की हड्डी का लचीलापन बनाए रखे",
        ],
      },
      {
        id: 10,
        type: "machine",
        title: "बीसीएम (ब्लाड सर्कुलेशन मसाजर)",
        image: "/images/photo-1518495973542-4542c06a5843.jpg",
        description:
          "उच्च आवृत्ति वाली भँवर कंपन (Vortex vibration) मशीन जो शरीर में गर्मी पैदा करने, रक्त कोशिकाओं को सक्रिय करने और मेटाबॉलिज्म तेज करने में बेहद प्रभावी है।",
        benefits: [
          "शरीर के आंतरिक विसरल फैट (फैट) को कम करे",
          "कोशिकाओं में ऑक्सीजन के स्तर को बढ़ाता है",
          "गठिया और मधुमेह के रोगियों के रक्त प्रवाह में हितकारी",
        ],
      },
    ],
  };

  // Gallery Data
  const gallery = [
    {
      id: 1,
      image: "/images/photo-1544367567-0f2fcb009e0b.jpg",
      category: "therapy",
      title: { en: "Acupressure Session", hi: "एक्यूप्रेशर सत्र" },
    },
    {
      id: 2,
      image: "/images/photo-1600334129128-685c5582fd35.jpg",
      category: "therapy",
      title: { en: "Acupuncture Electrodes", hi: "एक्यूपंक्चर इलेक्ट्रोड" },
    },
    {
      id: 3,
      image: "/images/photo-1512290923902-8a9f81dc236c.jpg",
      category: "therapy",
      title: { en: "Auricular Points Mapping", hi: "ओरिकुलर पॉइंट्स मैपिंग" },
    },
    {
      id: 4,
      image: "/images/photo-1600334089648-b0d9d3028eb2.jpg",
      category: "therapy",
      title: { en: "Reiki Crown Healing", hi: "रेकी क्राउन हीलिंग" },
    },
    {
      id: 5,
      image: "/images/photo-1515378791036-0648a3ef77b2.jpg",
      category: "machines",
      title: {
        en: "Aura Electromagnetic Diagnosis",
        hi: "आभा विद्युत चुंबकीय निदान",
      },
    },
    {
      id: 6,
      image: "/images/photo-1581091226825-a6a2a5aee158.jpg",
      category: "machines",
      title: {
        en: "Aculife Electro diagnosis Hand Pointing",
        hi: "एक्यूलाइफ डायग्नोसिस हैंडलिंग",
      },
    },
    {
      id: 7,
      image: "/images/photo-1675159364615-38e1f6b62282.jpg",
      category: "machines",
      title: {
        en: "Foot Reflex Zone Stimulator",
        hi: "पैर रिफ्लेक्स जोन उत्तेजक",
      },
    },
    {
      id: 8,
      image: "/images/photo-1596464716127-f2a82984de30.jpg",
      category: "machines",
      title: { en: "Physiological Relaxation Bed", hi: "शारीरिक विश्राम बेड" },
    },
    {
      id: 9,
      image: "/images/photo-1519823551278-64ac92734fb1.jpg",
      category: "center",
      title: {
        en: "Holistica Healing Room Front Desk Desk",
        hi: "हॉलिस्टिका आराम गृह फ्रंट डेस्क",
      },
    },
    {
      id: 10,
      image: "/images/photo-1506126613408-eca07ce68773.jpg",
      category: "center",
      title: {
        en: "Meditation and Serinity Gardens Front View View",
        hi: "शांत वातावरण एवं ध्यान कक्ष फ्रंट व्यू",
      },
    },
  ];

  // Testimonials Data
  const testimonials = {
    en: [
      {
        id: 1,
        name: "Rajesh Joshi",
        review:
          "I had severe cervical spondylosis and neck stiffness for 7 years. After 15 sessions of Auricular and Acupressure therapy by Dr. Dharmnath, the pain is 95% gone. Unbelievable results without medicines!",
        role: "Teacher, Tanakpur",
      },
      {
        id: 2,
        name: "Suman Saxena",
        review:
          "The BCM machine and Reiki sessions completely cured my regular gastric issues and systemic anxiety. I feel physically lighter and mentally extremely peaceful.",
        role: "Homemaker, Tanakpur",
      },
      {
        id: 3,
        name: "Harish Bisht",
        review:
          "Exceptional clinical care! Dr. Dharmnath Kumar spends time finding the root cause with the Aculife device. He treats you with natural energy wisdom. Highly recommended!",
        role: "Retired Officer",
      },
    ],
    hi: [
      {
        id: 1,
        name: "राजेश जोशी",
        review:
          "मुझे 7 साल से गंभीर सर्वाइकल स्पॉन्डिलाइतित और गर्दन में जकड़न थी। डॉ. धर्मनाथ द्वारा केवल 15 सत्रों की ओरिकुलर और एक्यूप्रेशर थेरेपी के बाद दर्द 95% गायब हो गया है। बिना दवाओं के अविश्वसनीय परिणाम!",
        role: "शिक्षक, टनकपुर",
      },
      {
        id: 2,
        name: "सुमन सक्सेना",
        review:
          "बीसीएम मशीन और रेकी सत्रों ने मेरी नियमित गैस्ट्रिक समस्याओं और मानसिक तनाव को पूरी तरह से ठीक कर दिया। मैं शारीरिक रूप से काफी सक्रिय और मानसिक रूप से शांत महसूस करती हूँ।",
        role: "गृहणी, टनकपुर",
      },
      {
        id: 3,
        name: "हरीश बिष्ट",
        review:
          "असाधारण नैदानिक उपचार! डॉ धर्मनाथ कुमार एक्यूलाइफ उपकरण से मुख्य समस्याओं को ढूंढते हैं और प्राकृतिक ऊर्जा विज्ञान के साथ चिकित्सा करते हैं। अत्यधिक अनुशंसित!",
        role: "सेवानिवृत्त अधिकारी",
      },
    ],
  };

  // Seven Chakras Info (from brochure slide 3)
  const chakraInfo = {
    en: [
      {
        id: 1,
        name: "Muladhara (Root Chakra)",
        fields: "Self-confidence, Security, Career",
        color: "#EF4444",
        benefit:
          "Establishes stability in life, removes subconscious fears, cures financial blockages.",
      },
      {
        id: 2,
        name: "Swadhisthana (Sacral Chakra)",
        fields: "Creativity, Emotions, Healthy Relationships",
        color: "#F97316",
        benefit:
          "Brings affection to relationships, enhances creative confidence and positive energetic vibes.",
      },
      {
        id: 3,
        name: "Manipura (Solar Plexus Chakra)",
        fields: "Willpower, Digestion, Leadership Strength",
        color: "#EAB308",
        benefit:
          "Boosts leadership power, optimizes digestion systems, completely resolves procrastination habits.",
      },
      {
        id: 4,
        name: "Anahata (Heart Chakra)",
        fields: "Universal Love, Compassion, Forgiveness",
        color: "#22C55E",
        benefit:
          "Provides comfort in heart-related blocks, infuses profound peace and capabilities to deeply connect.",
      },
      {
        id: 5,
        name: "Vishuddhi (Throat Chakra)",
        fields: "Communication, Truth, Self-Expression",
        color: "#06B6D4",
        benefit:
          "Brings powerful expression to your voice, helps present your ideas with absolute clarity and logic.",
      },
      {
        id: 6,
        name: "Ajna (Third Eye Chakra)",
        fields: "Intuition, Wisdom, Critical Decisions",
        color: "#6366F1",
        benefit:
          "Enhances discernment of right vs wrong, expands intellectual vision and future calculations.",
      },
      {
        id: 7,
        name: "Sahasrara (Crown Chakra)",
        fields: "Spirituality, Cosmic Peace, Oneness",
        color: "#A855F7",
        benefit:
          "Develops direct connection with cosmic wellness, puts a complete end to mental pressures.",
      },
    ],
    hi: [
      {
        id: 1,
        name: "मूलाधार (Root Chakra)",
        fields: "आत्मविश्वास, सुरक्षा, करियर",
        color: "#EF4444",
        benefit:
          "जीवन में समग्र स्थिरता आती है, आर्थिक तंगी दूर होती है, मन का भय समाप्त होता है।",
      },
      {
        id: 2,
        name: "स्वाधिष्ठान (Sacral Chakra)",
        fields: "रचनात्मकता, भावनाएं, रिश्ते",
        color: "#F97316",
        benefit:
          "पारिवारिक रिश्तों में मिठास, आत्मविश्वास और जीवन में सकारात्मक ऊर्जा बढ़ती है।",
      },
      {
        id: 3,
        name: "मणिपुर (Solar Plexus Chakra)",
        fields: "इच्छाशक्ति, पाचन, नेतृत्व",
        color: "#EAB308",
        benefit:
          "नेतृत्व क्षमता (लीडरशिप) बढ़ाए, पाचन तंत्र मजबूत करे और काम टालने की आदत दूर करे।",
      },
      {
        id: 4,
        name: "अनाहत (Heart Chakra)",
        fields: "प्रेम, करुणा, क्षमा",
        color: "#22C55E",
        benefit:
          "हृदय रोगों से राहत, मानसिक शांति की स्थापना और लोगों से गहरा जुड़ाव महसूस करने की क्षमता।",
      },
      {
        id: 5,
        name: "विशुद्धि (Throat Chakra)",
        fields: "कम्युनिकेशन, सच्चाई, आत्म-अभिव्यक्ति",
        color: "#06B6D4",
        benefit:
          "वाणी में सुंदर प्रभाव आता है, व्यक्ति अपनी बात समाज के सामने स्पष्टता से कह पाता है।",
      },
      {
        id: 6,
        name: "आज्ञा (Third Eye Chakra)",
        fields: "अंतर्ज्ञान, निर्णय क्षमता, बुद्धि",
        color: "#6366F1",
        benefit:
          "सही और गलत की पहचान करने की क्षमता बढ़ती है, भविष्य की समझ और गहरी दृष्टि सुधरती है।",
      },
      {
        id: 7,
        name: "सहस्रार (Crown Chakra)",
        fields: "आध्यात्मिकता, ब्रह्मांडीय शांति",
        color: "#A855F7",
        benefit:
          "ब्रह्मांड की दिव्य ऊर्जा से जुड़ाव, तीव्र मानसिक तनाव का पूर्ण अंत और असीम शांति।",
      },
    ],
  };

  // Contact Information
  const contactInfo = {
    phone1: "8865091102",
    phone2: "8279924781",
    email: "info@holisticawellness.com",
    address: {
      en: "Near Gyan Jewellers, Tanakpur, Champawat District, Uttarakhand - 262309",
      hi: "नियर ज्ञान ज्वैलर्स, टनकपुर, जिला चंपावत, उत्तराखंड - 262309",
    },
    googleMapIframe:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.4312683935296!2d80.1170044!3d29.0712711!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a0faee01e40a05%3A0xc3bad4f964047702!2sTanakpur%2C%20Uttarakhand%20262309!5e0!3m2!1sen!2sin!4v1717900000000!5m2!1sen!2sin",
    businessHours: {
      en: "Daily: 8:00 AM - 1:00 PM & 4:00 PM - 8:00 PM (Sunday Evening Off)",
      hi: "प्रतिदिन: सुबह 8:00 से दोपहर 1:00 बजे और शाम 4:00 से रात 8:00 बजे तक (रविवार संध्या अवकाश)",
    },
    socialLinks: {
      youtubeEmbedUrl: "https://www.youtube.com/embed/S_8q-5N3vV0",
      facebookPageUrl: "https://www.facebook.com/HolisticaWellnessTanakpur",
      instagramEmbedUrl: "https://www.instagram.com/p/C-X-9_YSkfB/embed",
    },
  };

  // 2. --- CONTROLLER ENDPOINTS ---
  app.get("/api/hero", (req, res) => {
    res.json(heroSlider);
  });

  app.get("/api/doctor", (req, res) => {
    res.json(doctorInfo);
  });

  app.get("/api/services", (req, res) => {
    res.json(services);
  });

  app.get("/api/gallery", (req, res) => {
    res.json(gallery);
  });

  app.get("/api/testimonials", (req, res) => {
    res.json(testimonials);
  });

  app.get("/api/chakras", (req, res) => {
    res.json(chakraInfo);
  });

  app.get("/api/contact", (req, res) => {
    res.json(contactInfo);
  });

  // Post endpoint for appointment booking
  app.post("/api/appointment", (req, res) => {
    const { name, phone, email, message, service } = req.body;
    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name and Phone number are required.",
      });
    }
    console.log("Appointment Request Submission Registered:", {
      name,
      phone,
      email,
      message,
      service,
    });
    res.json({
      success: true,
      message: {
        en: "Thank you for contacting HOLISTICA Wellness Center! We have received your inquiry and will call you shortly to confirm your scheduled slot.",
        hi: "हॉलिस्टिका वेलनेस सेंटर से संपर्क करने के लिए धन्यवाद! हमें आपका अनुरोध मिल गया है और हम जल्द ही आपकी अपॉइंटमेंट स्लॉट की पुष्टि के लिए आपसे संपर्क करेंगे।",
      },
    });
  });

  // Vite development middleware vs Static Production bundle resolver
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`HOLISTICA Wellness server running on port ${PORT}`);
  });
}

startServer();
