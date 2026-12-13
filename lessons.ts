export type QuizQuestion = {
  question: string;
  accepted: string[];
};

export type Lesson = {
  id: string;
  title: string;
  keywords: string[];
  explanation: string[];
  example: string;
  questions: QuizQuestion[];
  assessment?: "summative" | "formative";
};

export const lessons: Lesson[] = [
  {
    id: "reflection",
    title: "Reflection of Light",
    keywords: ["reflection", "prakash", "parawartan", "परावर्तन", "mirror", "darpan", "दर्पण", "shisha", "शीशा"],
    explanation: [
      "जब प्रकाश किसी चिकनी सतह से टकराकर वापस लौटता है, तो इसे प्रकाश का परावर्तन कहते हैं।",
      "जिस सतह से प्रकाश टकराता है, उसे परावर्तक सतह कहते हैं।",
      "समतल दर्पण में बनने वाला प्रतिबिंब सीधा और वस्तु के बराबर आकार का होता है।",
      "परावर्तन के नियम के अनुसार आपतन कोण और परावर्तन कोण बराबर होते हैं।"
    ],
    example: "जब आप आईने में अपना चेहरा देखते हैं, तो प्रकाश आपके चेहरे से आईने तक जाता है और वापस आपकी आँखों में आता है।",
    questions: [
      { question: "प्रकाश के परावर्तन में प्रकाश किससे टकराकर लौटता है?", accepted: ["सतह", "दर्पण", "mirror", "surface"] },
      { question: "आपतन कोण और परावर्तन कोण का क्या संबंध है?", accepted: ["बराबर", "समान", "equal"] },
      { question: "समतल दर्पण में प्रतिबिंब कैसा बनता है?", accepted: ["सीधा", "आभासी", "बराबर"] }
    ]
  },
  {
    id: "photosynthesis",
    title: "Photosynthesis",
    keywords: ["photosynthesis", "photo synthesis", "prakash sansleshan", "प्रकाश संश्लेषण", "paudhe", "पौधे", "patte", "पत्ते", "chlorophyll", "क्लोरोफिल"],
    explanation: [
      "हरे पौधे अपना भोजन बनाने की प्रक्रिया को Photosynthesis यानी प्रकाश संश्लेषण कहते हैं।",
      "इस प्रक्रिया में पौधे सूर्य के प्रकाश, पानी और कार्बन डाइऑक्साइड का उपयोग करते हैं।",
      "पत्तियों में मौजूद Chlorophyll सूर्य के प्रकाश को सोखने में मदद करता है।",
      "इस प्रक्रिया में भोजन बनता है और ऑक्सीजन बाहर निकलती है।"
    ],
    example: "जैसे रसोई में सामग्री से खाना बनता है, वैसे ही पौधे पत्तियों में पानी, हवा और सूरज की रोशनी से अपना भोजन बनाते हैं।",
    questions: [
      { question: "पौधे अपना भोजन किस प्रक्रिया से बनाते हैं?", accepted: ["photosynthesis", "प्रकाश संश्लेषण", "प्रकाशसंश्लेषण"] },
      { question: "पत्तियों का हरा रंग किसके कारण होता है?", accepted: ["chlorophyll", "क्लोरोफिल"] },
      { question: "प्रकाश संश्लेषण में कौन-सी गैस बाहर निकलती है?", accepted: ["ऑक्सीजन", "oxygen"] }
    ]
  },
  {
    id: "ohms-law",
    title: "Ohm’s Law",
    keywords: ["ohm", "ओम", "current", "करंट", "voltage", "वोल्टेज", "resistance", "प्रतिरोध", "bijli", "बिजली", "dhara", "धारा"],
    explanation: [
      "Ohm’s Law यानी ओम का नियम Voltage, Current और Resistance के बीच संबंध बताता है।",
      "इस नियम के अनुसार तापमान स्थिर रहने पर Current, Voltage के सीधे अनुपात में होता है।",
      "इसका सूत्र V = I × R है।",
      "यहाँ V वोल्टेज, I करंट और R प्रतिरोध को दर्शाता है।"
    ],
    example: "पानी की पाइप में दबाव बढ़ाने पर पानी का बहाव बढ़ सकता है। इसी तरह प्रतिरोध स्थिर हो तो वोल्टेज बढ़ाने पर करंट बढ़ता है।",
    questions: [
      { question: "Ohm’s Law का सूत्र क्या है?", accepted: ["v=i*r", "v=ir", "v = i × r", "v= i x r"] },
      { question: "विद्युत धारा को English में क्या कहते हैं?", accepted: ["current", "करंट"] },
      { question: "Resistance का हिंदी अर्थ क्या है?", accepted: ["प्रतिरोध"] }
    ]
  },
  {
    id: "chemical-reactions",
    title: "Chemical Reactions and Equations",
    keywords: ["chemical reaction", "chemical equation", "balance equation", "rasayanik abhikriya", "रासायनिक अभिक्रिया", "समीकरण संतुलित", "oxidation", "अपचयन", "विस्थापन"],
    explanation: [
      "जब पदार्थों में बदलाव होकर नए पदार्थ बनते हैं, तो इसे रासायनिक अभिक्रिया कहते हैं।",
      "रासायनिक समीकरण में अभिकारक बाईं ओर और उत्पाद दाईं ओर लिखे जाते हैं।",
      "संतुलित समीकरण में हर तत्व के परमाणुओं की संख्या दोनों ओर बराबर होती है।",
      "संयोजन, अपघटन, विस्थापन और द्विविस्थापन अभिक्रियाएँ इसके कुछ प्रकार हैं।"
    ],
    example: "लोहे पर जंग लगना एक रासायनिक बदलाव है; नया पदार्थ आयरन ऑक्साइड बनता है।",
    questions: [
      { question: "संतुलित समीकरण में दोनों ओर क्या बराबर होता है?", accepted: ["परमाणुओं की संख्या", "परमाणु", "atoms"] },
      { question: "जिस पदार्थ से प्रतिक्रिया शुरू होती है, उसे क्या कहते हैं?", accepted: ["अभिकारक", "reactant"] }
    ]
  },
  {
    id: "acids-bases-salts",
    title: "Acids, Bases and Salts",
    assessment: "formative",
    keywords: ["acid", "acids", "base", "bases", "salt", "salts", "amla", "aml", "kshar", "लवण", "अम्ल", "क्षार", "neutralization", "उदासीनीकरण", "ph scale"],
    explanation: [
      "अम्ल पानी में हाइड्रोजन आयन और क्षार हाइड्रॉक्साइड आयन दे सकते हैं।",
      "सूचक जैसे लिटमस अम्ल और क्षार में अलग रंग दिखाते हैं।",
      "अम्ल और क्षार की अभिक्रिया से सामान्यतः लवण और पानी बनते हैं; इसे उदासीनीकरण कहते हैं।",
      "CBSE 2026–27 में यह विषय formative अभ्यास के लिए है; logarithmic pH की परिभाषा आवश्यक नहीं है।"
    ],
    example: "चींटी के डंक का अम्लीय असर हल्के क्षारीय पदार्थ से कम हो सकता है; किसी रसायन को त्वचा पर लगाने से पहले सुरक्षित निर्देश मानें।",
    questions: [
      { question: "अम्ल और क्षार की अभिक्रिया को क्या कहते हैं?", accepted: ["उदासीनीकरण", "neutralization"] },
      { question: "अम्ल की पहचान के लिए कौन-सा सूचक इस्तेमाल किया जा सकता है?", accepted: ["लिटमस", "litmus"] }
    ]
  },
  {
    id: "periodic-classification",
    title: "Periodic Classification of Elements",
    assessment: "formative",
    keywords: ["periodic table", "periodic classification", "periodic law", "mendeleev", "आवर्त सारणी", "आवर्त वर्गीकरण", "mendeleev"],
    explanation: [
      "आवर्त सारणी तत्वों को उनके गुणों और परमाणु क्रमांक के आधार पर व्यवस्थित करती है।",
      "एक ही समूह के तत्वों में अक्सर मिलते-जुलते रासायनिक गुण होते हैं।",
      "आधुनिक आवर्त सारणी में तत्व बढ़ते परमाणु क्रमांक के क्रम में रखे जाते हैं।",
      "CBSE 2026–27 में यह विषय formative अध्ययन के लिए है।"
    ],
    example: "आवर्त सारणी को व्यवस्थित सूची की तरह समझें: स्थान देखकर तत्व के कुछ गुणों का अनुमान लगाया जा सकता है।",
    questions: [
      { question: "आधुनिक आवर्त सारणी में तत्व किस क्रम में रखे जाते हैं?", accepted: ["परमाणु क्रमांक", "atomic number"] },
      { question: "एक ही समूह के तत्वों में क्या समानता हो सकती है?", accepted: ["गुण", "समान रासायनिक गुण", "similar properties"] }
    ]
  },
  {
    id: "metals-nonmetals",
    title: "Metals and Non-metals",
    assessment: "formative",
    keywords: ["metal", "metals", "nonmetal", "non-metal", "धातु", "अधातु", "reactivity series", "क्रियाशीलता श्रेणी", "corrosion", "संक्षारण", "ionic compound"],
    explanation: [
      "अधिकांश धातुएँ चमकदार होती हैं और बिजली तथा ऊष्मा की अच्छी चालक होती हैं।",
      "अधातुओं के गुण अलग-अलग होते हैं; कई अधातुएँ धातुओं की तरह चालक नहीं होतीं।",
      "क्रियाशीलता श्रेणी धातुओं को उनकी रासायनिक सक्रियता के क्रम में रखती है।",
      "जंग लगना संक्षारण का एक उदाहरण है; रंग या तेल की परत इसे धीमा कर सकती है।"
    ],
    example: "लोहे की कील पर पेंट करने से पानी और हवा का संपर्क घटता है, इसलिए जंग लगने की गति कम हो सकती है।",
    questions: [
      { question: "लोहे पर जंग लगना किस प्रक्रिया का उदाहरण है?", accepted: ["संक्षारण", "corrosion"] },
      { question: "धातुओं को सक्रियता के क्रम में दिखाने वाली सूची क्या कहलाती है?", accepted: ["क्रियाशीलता श्रेणी", "reactivity series"] }
    ]
  },
  {
    id: "carbon-compounds",
    title: "Carbon and its Compounds",
    assessment: "formative",
    keywords: ["carbon compound", "carbon compounds", "covalent bond", "hydrocarbon", "कार्बन यौगिक", "सहसंयोजक बंध", "हाइड्रोकार्बन", "ethanol", "ethanoic acid", "साबुन", "detergent"],
    explanation: [
      "कार्बन प्रायः सहसंयोजक बंध बनाता है, जिसमें परमाणु इलेक्ट्रॉन साझा करते हैं।",
      "केवल कार्बन और हाइड्रोजन से बने यौगिक हाइड्रोकार्बन कहलाते हैं।",
      "संतृप्त यौगिकों में कार्बन परमाणुओं के बीच एकल बंध होते हैं; असंतृप्त में कम-से-कम एक द्वि या त्रि-बंध होता है।",
      "साबुन और डिटर्जेंट पानी और चिकनाई को साथ हटाने में मदद करते हैं।"
    ],
    example: "खाना पकाने की गैस में मौजूद कुछ हाइड्रोकार्बन जलने पर ऊर्जा देते हैं।",
    questions: [
      { question: "कार्बन और हाइड्रोजन से बने यौगिक क्या कहलाते हैं?", accepted: ["हाइड्रोकार्बन", "hydrocarbon"] },
      { question: "इलेक्ट्रॉन साझा करने वाला बंध क्या कहलाता है?", accepted: ["सहसंयोजक बंध", "covalent bond"] }
    ]
  },
  {
    id: "life-processes",
    title: "Life Processes",
    keywords: ["life process", "life processes", "nutrition", "respiration", "transport", "excretion", "जीवन प्रक्रिया", "पोषण", "श्वसन", "परिवहन", "उत्सर्जन", "digestion", "पाचन"],
    explanation: [
      "जीवित रहने के लिए पोषण, श्वसन, पदार्थों का परिवहन और उत्सर्जन जैसी प्रक्रियाएँ जरूरी हैं।",
      "पौधे प्रकाश संश्लेषण से भोजन बनाते हैं; मनुष्य भोजन को पचाकर पोषक तत्व लेते हैं।",
      "श्वसन में कोशिकाएँ भोजन से ऊर्जा प्राप्त करती हैं।",
      "रक्त मनुष्यों में ऑक्सीजन और अन्य पदार्थों को अलग-अलग अंगों तक पहुँचाता है।"
    ],
    example: "दौड़ने पर साँस तेज होना दिखाता है कि शरीर को ऊर्जा बनाने के लिए अधिक ऑक्सीजन चाहिए।",
    questions: [
      { question: "मनुष्यों में ऑक्सीजन और पोषक पदार्थों को कौन पहुँचाता है?", accepted: ["रक्त", "blood"] },
      { question: "पौधे अपना भोजन बनाने के लिए कौन-सी प्रक्रिया करते हैं?", accepted: ["प्रकाश संश्लेषण", "photosynthesis"] }
    ]
  },
  {
    id: "control-coordination",
    title: "Control and Coordination",
    keywords: ["control and coordination", "coordination", "nervous system", "reflex action", "tropic movement", "plant hormone", "नियंत्रण और समन्वय", "तंत्रिका तंत्र", "प्रतिवर्ती क्रिया", "अनुवर्तन", "हार्मोन"],
    explanation: [
      "तंत्रिका तंत्र और हार्मोन शरीर के अंगों के काम में समन्वय बनाते हैं।",
      "प्रतिवर्ती क्रिया तेज और अनैच्छिक प्रतिक्रिया होती है, जैसे गर्म चीज से हाथ तुरंत हटाना।",
      "पौधे प्रकाश या गुरुत्व जैसे उद्दीपनों के प्रति दिशा-विशेष में बढ़ सकते हैं।",
      "हार्मोन रासायनिक संदेशवाहक हैं जो शरीर की कई प्रक्रियाओं को नियंत्रित करते हैं।"
    ],
    example: "खिड़की की ओर झुका पौधा प्रकाश के प्रति वृद्धि प्रतिक्रिया दिखाता है।",
    questions: [
      { question: "गर्म वस्तु से हाथ तुरंत हटाना किस क्रिया का उदाहरण है?", accepted: ["प्रतिवर्ती क्रिया", "reflex action"] },
      { question: "शरीर में रासायनिक संदेशवाहक क्या कहलाते हैं?", accepted: ["हार्मोन", "hormones"] }
    ]
  },
  {
    id: "reproduction",
    title: "Reproduction",
    keywords: ["reproduction", "asexual reproduction", "sexual reproduction", "reproductive health", "प्रजनन", "अलैंगिक प्रजनन", "लैंगिक प्रजनन", "binary fission", "कलिका", "budding"],
    explanation: [
      "प्रजनन से जीव अपनी ही प्रजाति की नई संतति उत्पन्न करते हैं।",
      "अलैंगिक प्रजनन में सामान्यतः एक जनक से संतति बनती है; लैंगिक प्रजनन में युग्मकों का संलयन होता है।",
      "अमीबा में द्विखंडन और यीस्ट में कलिका बनना अलैंगिक प्रजनन के उदाहरण हैं।",
      "प्रजनन स्वास्थ्य में शरीर, सहमति, सुरक्षित व्यवहार और विश्वसनीय स्वास्थ्य जानकारी शामिल हैं।"
    ],
    example: "यीस्ट की कोशिका पर छोटी कली बनकर बढ़ती है और अलग जीव बन सकती है।",
    questions: [
      { question: "अमीबा में अलैंगिक प्रजनन का सामान्य तरीका क्या है?", accepted: ["द्विखंडन", "binary fission"] },
      { question: "यीस्ट में बनने वाली छोटी उभार प्रक्रिया क्या कहलाती है?", accepted: ["कलिका", "budding"] }
    ]
  },
  {
    id: "heredity-evolution",
    title: "Heredity and Evolution",
    assessment: "formative",
    keywords: ["heredity", "inheritance", "evolution", "mendel", "gene", "genes", "chromosome", "वंशागति", "आनुवंशिकता", "विकास", "जीन", "गुणसूत्र"],
    explanation: [
      "वंशागति में माता-पिता से कुछ गुण संतति तक पहुँचते हैं।",
      "जीन DNA के हिस्से हैं और गुणसूत्रों पर पाए जाते हैं।",
      "मेंडल ने मटर के पौधों पर प्रयोग करके वंशागति के कुछ नियम समझाए।",
      "CBSE 2026–27 में Heredity and Evolution को formative अध्ययन के रूप में रखा गया है।"
    ],
    example: "परिवार में आँखों या बालों के कुछ गुण मिलते-जुलते दिख सकते हैं, लेकिन हर व्यक्ति में विविधता भी होती है।",
    questions: [
      { question: "वंशागति की जानकारी से जुड़े DNA के हिस्से क्या कहलाते हैं?", accepted: ["जीन", "genes"] },
      { question: "वंशागति के अध्ययन में प्रसिद्ध मटर के प्रयोग किसने किए?", accepted: ["मेंडल", "mendel"] }
    ]
  },
  {
    id: "light-lenses-eye",
    title: "Light, Lenses and the Human Eye",
    keywords: ["refraction", "lens", "lenses", "human eye", "myopia", "hypermetropia", "अपवर्तन", "लेंस", "मानव नेत्र", "निकट दृष्टि", "दूर दृष्टि", "प्रिज्म", "dispersion", "scattering"],
    explanation: [
      "अपवर्तन में प्रकाश एक माध्यम से दूसरे माध्यम में जाते समय अपनी दिशा बदल सकता है।",
      "उत्तल और अवतल लेंस अलग-अलग प्रकार के प्रतिबिंब बनाते हैं; लेंस की क्षमता डायॉप्टर में मापी जाती है।",
      "मानव आँख में लेंस प्रकाश को रेटिना पर केंद्रित करता है; दृष्टि-दोषों को उपयुक्त लेंस से सुधारा जा सकता है।",
      "प्रिज्म श्वेत प्रकाश को अलग-अलग रंगों में बाँट सकता है; इसे वर्ण-विक्षेपण कहते हैं।"
    ],
    example: "पानी में रखा चम्मच मुड़ा हुआ दिख सकता है क्योंकि प्रकाश पानी और हवा की सीमा पर अपवर्तित होता है।",
    questions: [
      { question: "एक माध्यम से दूसरे में जाते समय प्रकाश की दिशा बदलने को क्या कहते हैं?", accepted: ["अपवर्तन", "refraction"] },
      { question: "आँख में प्रतिबिंब कहाँ बनता है?", accepted: ["रेटिना", "retina"] }
    ]
  },
  {
    id: "electricity-circuits",
    title: "Electricity and Circuits",
    keywords: ["electricity", "electric circuit", "electric power", "series circuit", "parallel circuit", "resistivity", "विद्युत धारा", "विद्युत परिपथ", "विद्युत शक्ति", "श्रेणी क्रम", "समांतर क्रम", "ऊष्मीय प्रभाव"],
    explanation: [
      "बंद परिपथ में आवेश के प्रवाह को विद्युत धारा कहते हैं।",
      "प्रतिरोधों को श्रेणी क्रम में जोड़ने पर समान धारा बहती है; समांतर क्रम में हर शाखा पर समान विभवांतर होता है।",
      "विद्युत शक्ति की गणना P = V × I से की जा सकती है।",
      "बिजली के उपकरणों और घरेलू परिपथों के साथ हमेशा सुरक्षित दूरी और उचित सावधानी रखें।"
    ],
    example: "घर में बल्ब अलग-अलग चालू रह सकते हैं क्योंकि घरेलू उपकरण सामान्यतः समांतर शाखाओं में जुड़े होते हैं।",
    questions: [
      { question: "विद्युत शक्ति का एक सरल सूत्र क्या है?", accepted: ["p=v*i", "p=vi", "p = v × i"] },
      { question: "घरेलू उपकरण सामान्यतः किस संयोजन में जुड़े होते हैं?", accepted: ["समांतर", "parallel"] }
    ]
  },
  {
    id: "magnetic-effects",
    title: "Magnetic Effects of Electric Current",
    keywords: ["magnetic effect", "magnetic field", "solenoid", "fleming left hand rule", "magnetic field lines", "विद्युत धारा का चुंबकीय प्रभाव", "चुंबकीय क्षेत्र", "परिनालिका", "फ्लेमिंग"],
    explanation: [
      "विद्युत धारा बहने वाले तार के आसपास चुंबकीय क्षेत्र बनता है।",
      "परिनालिका यानी solenoid का चुंबकीय क्षेत्र छड़ चुंबक जैसा हो सकता है।",
      "फ्लेमिंग का बायाँ हाथ नियम चुंबकीय क्षेत्र में धारा-वाहित चालक पर लगने वाली बल की दिशा बताता है।",
      "घरेलू विद्युत परिपथ में फ्यूज या सर्किट ब्रेकर अधिक धारा से सुरक्षा देते हैं।"
    ],
    example: "कम्पास को धारा-वाहित तार के पास रखने पर सुई का मुड़ना चुंबकीय प्रभाव दिखाता है।",
    questions: [
      { question: "धारा-वाहित सीधे तार के चारों ओर क्या बनता है?", accepted: ["चुंबकीय क्षेत्र", "magnetic field"] },
      { question: "परिनालिका का English नाम क्या है?", accepted: ["solenoid"] }
    ]
  },
  {
    id: "electric-machines-formative",
    title: "Electric Motor and Generator",
    assessment: "formative",
    keywords: ["electric motor", "electric generator", "electromagnetic induction", "विद्युत मोटर", "विद्युत जनित्र", "विद्युत चुम्बकीय प्रेरण", "fleming right hand"],
    explanation: [
      "विद्युत मोटर विद्युत ऊर्जा को यांत्रिक ऊर्जा में बदलती है।",
      "जनित्र यांत्रिक ऊर्जा से विद्युत ऊर्जा उत्पन्न करता है।",
      "विद्युत चुम्बकीय प्रेरण में चुंबकीय क्षेत्र में बदलाव से चालक में प्रेरित धारा बन सकती है।",
      "CBSE 2026–27 में मोटर, विद्युत चुम्बकीय प्रेरण और जनित्र formative अभ्यास के विषय हैं।"
    ],
    example: "हाथ से घुमाए गए छोटे जनित्र में कुंडली के पास चुंबक की गति से विद्युत उत्पन्न हो सकती है।",
    questions: [
      { question: "विद्युत मोटर किस ऊर्जा को यांत्रिक ऊर्जा में बदलती है?", accepted: ["विद्युत ऊर्जा", "electrical energy"] },
      { question: "जनित्र किस ऊर्जा को विद्युत ऊर्जा में बदलता है?", accepted: ["यांत्रिक ऊर्जा", "mechanical energy"] }
    ]
  },
  {
    id: "environment",
    title: "Our Environment",
    keywords: ["environment", "ecosystem", "food chain", "biodegradable", "non-biodegradable", "ozone depletion", "पर्यावरण", "पारिस्थितिकी तंत्र", "खाद्य श्रृंखला", "जैव अपघटनीय", "ओजोन क्षय"],
    explanation: [
      "पारिस्थितिकी तंत्र में जीव और उनका निर्जीव परिवेश एक-दूसरे से जुड़े होते हैं।",
      "खाद्य श्रृंखला में ऊर्जा एक जीव से दूसरे जीव तक जाती है।",
      "जैव अपघटनीय पदार्थ सूक्ष्मजीवों से टूट सकते हैं; कुछ प्लास्टिक जैसे पदार्थ बहुत धीरे टूटते हैं।",
      "कचरे को कम करना और सही तरह अलग करना पर्यावरण पर दबाव घटाने में मदद करता है।"
    ],
    example: "पत्तियाँ मिट्टी में सड़कर पोषक तत्व वापस कर सकती हैं, जबकि प्लास्टिक को अलग से इकट्ठा करना चाहिए।",
    questions: [
      { question: "जीवों और उनके परिवेश के तंत्र को क्या कहते हैं?", accepted: ["पारिस्थितिकी तंत्र", "ecosystem"] },
      { question: "सूक्ष्मजीवों से टूट सकने वाले पदार्थ क्या कहलाते हैं?", accepted: ["जैव अपघटनीय", "biodegradable"] }
    ]
  },
];

export function normalize(value: string): string {
  return value.toLowerCase().normalize("NFKC").replace(/[.,!?।]/g, " ").replace(/\s+/g, " ").trim();
}

function levenshtein(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const old = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
      previous = old;
    }
  }
  return row[b.length];
}

export function findLesson(input: string): Lesson | null {
  const text = normalize(input);
  let best: Lesson | null = null;
  let bestScore = 0;
  for (const lesson of lessons) {
    let score = 0;
    for (const keyword of lesson.keywords) {
      const key = normalize(keyword);
      if (text.includes(key)) score += 2;
      else if (key.length > 4 && text.split(" ").some((word) => levenshtein(word, key) <= 2)) score += 1;
    }
    if (score > bestScore) {
      best = lesson;
      bestScore = score;
    }
  }
  return best;
}