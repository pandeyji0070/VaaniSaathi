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
  }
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