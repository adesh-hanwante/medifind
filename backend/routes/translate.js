const express = require('express');
const router = express.Router();

const translations = {
  Hindi: {
    fever: 'बुखार', headache: 'सिरदर्द', cough: 'खांसी',
    cold: 'जुकाम', pain: 'दर्द', stomach: 'पेट',
    vomiting: 'उल्टी', dizziness: 'चक्कर', weakness: 'कमजोरी',
    breathing: 'सांस लेने में तकलीफ', rash: 'त्वचा पर दाने',
    throat: 'गले में दर्द', chest: 'सीने में दर्द',
    back: 'पीठ दर्द', eye: 'आंख में दर्द',
    default: 'मुझे चिकित्सा सहायता चाहिए।'
  },
  Marathi: {
    fever: 'ताप', headache: 'डोकेदुखी', cough: 'खोकला',
    cold: 'सर्दी', pain: 'वेदना', stomach: 'पोटदुखी',
    vomiting: 'उलटी', dizziness: 'चक्कर', weakness: 'अशक्तपणा',
    breathing: 'श्वास घेण्यास त्रास', rash: 'त्वचेवर पुरळ',
    throat: 'घसा दुखणे', chest: 'छातीत दुखणे',
    back: 'पाठदुखी', eye: 'डोळ्यात दुखणे',
    default: 'मला वैद्यकीय मदत हवी आहे।'
  },
  Telugu: {
    fever: 'జ్వరం', headache: 'తలనొప్పి', cough: 'దగ్గు',
    cold: 'జలుబు', pain: 'నొప్పి', stomach: 'కడుపు నొప్పి',
    vomiting: 'వాంతులు', dizziness: 'తలతిరగడం', weakness: 'బలహీనత',
    breathing: 'శ్వాస తీసుకోవడం కష్టంగా ఉంది', rash: 'చర్మంపై దద్దుర్లు',
    throat: 'గొంతు నొప్పి', chest: 'ఛాతీ నొప్పి',
    back: 'వీపు నొప్పి', eye: 'కంటి నొప్పి',
    default: 'నాకు వైద్య సహాయం కావాలి।'
  },
  Tamil: {
    fever: 'காய்ச்சல்', headache: 'தலைவலி', cough: 'இருமல்',
    cold: 'சளி', pain: 'வலி', stomach: 'வயிற்று வலி',
    vomiting: 'வாந்தி', dizziness: 'தலைசுற்றல்', weakness: 'பலவீனம்',
    breathing: 'மூச்சு விட கஷ்டம்', rash: 'தோல் படர்தாமரை',
    throat: 'தொண்டை வலி', chest: 'மார்பு வலி',
    back: 'முதுகு வலி', eye: 'கண் வலி',
    default: 'எனக்கு மருத்துவ உதவி தேவை।'
  },
  Kannada: {
    fever: 'ಜ್ವರ', headache: 'ತಲೆನೋವು', cough: 'ಕೆಮ್ಮು',
    cold: 'ಶೀತ', pain: 'ನೋವು', stomach: 'ಹೊಟ್ಟೆ ನೋವು',
    vomiting: 'ವಾಂತಿ', dizziness: 'ತಲೆ ಸುತ್ತು', weakness: 'ದೌರ್ಬಲ್ಯ',
    breathing: 'ಉಸಿರಾಟದ ತೊಂದರೆ', rash: 'ಚರ್ಮದ ದದ್ದು',
    throat: 'ಗಂಟಲು ನೋವು', chest: 'ಎದೆ ನೋವು',
    back: 'ಬೆನ್ನು ನೋವು', eye: 'ಕಣ್ಣು ನೋವು',
    default: 'ನನಗೆ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಬೇಕು।'
  },
  Bengali: {
    fever: 'জ্বর', headache: 'মাথাব্যথা', cough: 'কাশি',
    cold: 'সর্দি', pain: 'ব্যথা', stomach: 'পেটে ব্যথা',
    vomiting: 'বমি', dizziness: 'মাথা ঘোরা', weakness: 'দুর্বলতা',
    breathing: 'শ্বাস নিতে কষ্ট', rash: 'ত্বকে ফুসকুড়ি',
    throat: 'গলা ব্যথা', chest: 'বুকে ব্যথা',
    back: 'পিঠে ব্যথা', eye: 'চোখে ব্যথা',
    default: 'আমার চিকিৎসা সাহায্য দরকার।'
  }
};

const urgencyMap = {
  high: ['chest pain', 'chest', 'breathing', 'unconscious', 'bleeding', 'stroke', 'heart'],
  moderate: ['fever', 'vomiting', 'dizziness', 'stomach', 'headache', 'pain'],
  low: ['cold', 'cough', 'rash', 'throat', 'eye', 'back']
};

router.post('/', async (req, res) => {
  try {
    const { text, language } = req.body;
    const lower = text.toLowerCase();
    const langData = translations[language] || translations['Hindi'];

    // Build translation by matching keywords
    const matched = [];
    Object.keys(langData).forEach(key => {
      if (key !== 'default' && lower.includes(key)) {
        matched.push(langData[key]);
      }
    });

    const translation = matched.length > 0
      ? `${langData.default} ${matched.join(', ')}.`
      : langData.default;

    // Determine urgency
    let urgency = 'Low';
    let urgencyNote = 'Can visit clinic at your convenience.';
    if (urgencyMap.high.some(w => lower.includes(w))) {
      urgency = 'High';
      urgencyNote = 'Seek emergency care immediately.';
    } else if (urgencyMap.moderate.some(w => lower.includes(w))) {
      urgency = 'Moderate';
      urgencyNote = 'Visit a doctor within 24 hours.';
    }

    // Doctor note
    const doctorNote = `Patient is a traveler reporting: ${text}. Please assist with diagnosis and treatment.`;

    res.json({
      original: text,
      translation,
      doctorNote,
      urgency,
      urgencyNote
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;