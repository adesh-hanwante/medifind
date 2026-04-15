const mongoose = require("mongoose");
require("dotenv").config({ path: __dirname + "/../.env" });

const Clinic = require("../models/Clinic");
const Symptom = require("../models/Symptom");
const Emergency = require("../models/Emergency");

console.log("Mongo URI:", process.env.MONGO_URI);
const clinics = [
  { 
    name: "Orange City Hospital", 
    specialization: "General Physician", 
    fee: 400, 
    languages: ["English", "Hindi", "Marathi", "Telugu"], 
    rating: 4.5, 
    distance: "1.2 km", 
    address: "Khamla Road, Nagpur - 440025", 
    openNow: true, 
    timing: "24 Hours", 
    phone: "07122271111", 
    lat: 21.1367, 
    lng: 79.0856 
  },
  { 
    name: "Alexis Multispeciality Hospital", 
    specialization: "Multi-Speciality", 
    fee: 600, 
    languages: ["English", "Hindi", "Marathi"], 
    rating: 4.7, 
    distance: "2.1 km", 
    address: "Nagpur-Wardha Road, Nagpur - 440015", 
    openNow: true, 
    timing: "24 Hours", 
    phone: "07126641234", 
    lat: 21.1198, 
    lng: 79.0747 
  },
  { 
    name: "Wockhardt Hospital", 
    specialization: "Multi-Speciality", 
    fee: 700, 
    languages: ["English", "Hindi"], 
    rating: 4.6, 
    distance: "2.8 km", 
    address: "Trimurti Nagar, Nagpur - 440022", 
    openNow: true, 
    timing: "24 Hours", 
    phone: "07122424242", 
    lat: 21.1412, 
    lng: 79.0634 
  },
  { 
    name: "Lata Mangeshkar Hospital", 
    specialization: "General Physician", 
    fee: 350, 
    languages: ["English", "Hindi", "Marathi"], 
    rating: 4.4, 
    distance: "3.5 km", 
    address: "Digdoh Hills, Hingna Road, Nagpur - 440019", 
    openNow: true, 
    timing: "24 Hours", 
    phone: "07122726600", 
    lat: 21.1623, 
    lng: 78.9823 
  },
  { 
    name: "Getwell Hospital", 
    specialization: "General Physician", 
    fee: 300, 
    languages: ["Hindi", "Marathi", "English"], 
    rating: 4.2, 
    distance: "1.8 km", 
    address: "Ramdaspeth, Nagpur - 440010", 
    openNow: true, 
    timing: "8AM - 10PM", 
    phone: "07122443344", 
    lat: 21.1489, 
    lng: 79.0821 
  },
  { 
    name: "Care Hospital Nagpur", 
    specialization: "Cardiologist", 
    fee: 800, 
    languages: ["English", "Hindi", "Telugu"], 
    rating: 4.7, 
    distance: "2.5 km", 
    address: "Bharat Nagar, Wardha Road, Nagpur - 440034", 
    openNow: true, 
    timing: "24 Hours", 
    phone: "07126606000", 
    lat: 21.1289, 
    lng: 79.0912 
  },
  { 
    name: "NKP Salve Institute", 
    specialization: "Pulmonologist", 
    fee: 600, 
    languages: ["English", "Hindi", "Marathi"], 
    rating: 4.8, 
    distance: "4.0 km", 
    address: "Digdoh Hills, Nagpur - 440019", 
    openNow: true, 
    timing: "9AM - 6PM", 
    phone: "07122726601", 
    lat: 21.1634, 
    lng: 78.9801 
  },
  { 
    name: "Ashtvinayak Hospital", 
    specialization: "Orthopedic", 
    fee: 500, 
    languages: ["Hindi", "Marathi"], 
    rating: 4.3, 
    distance: "1.5 km", 
    address: "Pratap Nagar, Nagpur - 440022", 
    openNow: false, 
    timing: "9AM - 5PM", 
    phone: "07122534534", 
    lat: 21.1501, 
    lng: 79.0523 
  },
  { 
    name: "Dande Hospital", 
    specialization: "Pediatrician", 
    fee: 400, 
    languages: ["English", "Hindi", "Marathi"], 
    rating: 4.5, 
    distance: "1.0 km", 
    address: "Dharampeth, Nagpur - 440010", 
    openNow: true, 
    timing: "9AM - 9PM", 
    phone: "07122553311", 
    lat: 21.1523, 
    lng: 79.0812 
  },
  { 
    name: "Centre Point Hospital", 
    specialization: "Gastroenterologist", 
    fee: 700, 
    languages: ["English", "Hindi"], 
    rating: 4.6, 
    distance: "3.0 km", 
    address: "Central Avenue Road, Nagpur - 440008", 
    openNow: true, 
    timing: "9AM - 8PM", 
    phone: "07122724444", 
    lat: 21.1456, 
    lng: 79.0923 
  },
  { 
    name: "Nagpur Eye Care Centre", 
    specialization: "Ophthalmologist", 
    fee: 500, 
    languages: ["English", "Hindi", "Marathi"], 
    rating: 4.4, 
    distance: "2.2 km", 
    address: "Sadar, Nagpur - 440001", 
    openNow: true, 
    timing: "10AM - 7PM", 
    phone: "07122530000", 
    lat: 21.1467, 
    lng: 79.0934 
  },
  { 
    name: "Neurology Institute Nagpur", 
    specialization: "Neurologist", 
    fee: 850, 
    languages: ["English", "Hindi"], 
    rating: 4.7, 
    distance: "3.2 km", 
    address: "Ramdaspeth, Nagpur - 440010", 
    openNow: true, 
    timing: "10AM - 6PM", 
    phone: "07122442200", 
    lat: 21.1489, 
    lng: 79.0765 
  },
  { 
    name: "Skin & Hair Clinic Nagpur", 
    specialization: "Dermatologist", 
    fee: 500, 
    languages: ["English", "Hindi", "Marathi"], 
    rating: 4.3, 
    distance: "1.8 km", 
    address: "Dharampeth, Nagpur - 440010", 
    openNow: true, 
    timing: "10AM - 7PM", 
    phone: "07122545454", 
    lat: 21.1534, 
    lng: 79.0798 
  },
  { 
    name: "ENT Care Clinic", 
    specialization: "ENT Specialist", 
    fee: 450, 
    languages: ["Hindi", "Marathi", "English"], 
    rating: 4.2, 
    distance: "2.0 km", 
    address: "Sitabuldi, Nagpur - 440012", 
    openNow: false, 
    timing: "9AM - 6PM", 
    phone: "07122743333", 
    lat: 21.1412, 
    lng: 79.0878 
  },
  { 
    name: "Nagpur Women Clinic", 
    specialization: "Gynecologist", 
    fee: 500, 
    languages: ["English", "Hindi", "Marathi"], 
    rating: 4.6, 
    distance: "1.7 km", 
    address: "Ambazari, Nagpur - 440010", 
    openNow: true, 
    timing: "9AM - 8PM", 
    phone: "07122223344", 
    lat: 21.1423, 
    lng: 79.0634 
  },
];

const symptoms = [
  { symptoms: ["fever", "cough", "cold", "body pain"], recommendedDoctor: "General Physician", urgency: "Moderate", advice: "Rest well, stay hydrated. Visit doctor if fever exceeds 102°F." },
  { symptoms: ["chest pain", "breathing difficulty", "shortness of breath"], recommendedDoctor: "Emergency Care / Cardiologist", urgency: "High", advice: "Go to emergency immediately. Do not delay." },
  { symptoms: ["stomach pain", "vomiting", "nausea", "diarrhea"], recommendedDoctor: "Gastroenterologist", urgency: "Moderate", advice: "Stay hydrated. Avoid spicy food. Visit doctor if pain persists." },
  { symptoms: ["skin rash", "itching", "allergy", "redness"], recommendedDoctor: "Dermatologist", urgency: "Low", advice: "Avoid scratching. Apply cold compress. Visit dermatologist." },
  { symptoms: ["sore throat", "ear pain", "hearing loss", "nasal block"], recommendedDoctor: "ENT Specialist", urgency: "Low", advice: "Gargle with warm salt water. Visit ENT if pain persists beyond 2 days." },
  { symptoms: ["headache", "migraine", "dizziness", "fainting"], recommendedDoctor: "Neurologist / General Physician", urgency: "Moderate", advice: "Rest in a quiet dark room. Visit doctor if headache is severe or recurring." },
  { symptoms: ["eye pain", "blurred vision", "redness in eye"], recommendedDoctor: "Ophthalmologist", urgency: "Moderate", advice: "Avoid rubbing eyes. Visit eye specialist immediately." },
  { symptoms: ["joint pain", "back pain", "fracture", "sprain"], recommendedDoctor: "Orthopedic", urgency: "Moderate", advice: "Apply ice pack. Avoid movement. Visit orthopedic clinic." },
  { symptoms: ["child fever", "child vomiting", "child rash"], recommendedDoctor: "Pediatrician", urgency: "Moderate", advice: "Keep child hydrated. Visit pediatrician as soon as possible." },
  { symptoms: ["anxiety", "depression", "stress", "sleep issues"], recommendedDoctor: "Psychiatrist", urgency: "Low", advice: "Practice deep breathing. Speak to a mental health professional." },
  { symptoms: ["cough", "wheezing", "asthma", "breathing problem"], recommendedDoctor: "Pulmonologist", urgency: "High", advice: "Use inhaler if available. Seek medical help immediately if breathing worsens." },
  { symptoms: ["tooth pain", "gum bleeding", "toothache"], recommendedDoctor: "Dentist", urgency: "Low", advice: "Rinse with warm salt water. Visit dentist within 24 hours." }
];

const emergencies = [
  { name: "Orange City Hospital", address: "Khamla Road, Nagpur", contact: "0712-2222222", distance: "1.5 km", lat: 21.1398, lng: 79.0845 },
  { name: "Alexis Multispeciality Hospital", address: "Nagpur-Wardha Road, Nagpur", contact: "0712-3333333", distance: "2.8 km", lat: 21.1323, lng: 79.0912 },
  { name: "Getwell Hospital", address: "Ramdaspeth, Nagpur", contact: "0712-4444444", distance: "3.2 km", lat: 21.1489, lng: 79.0765 },
  { name: "Lata Mangeshkar Hospital", address: "Digdoh Hills, Nagpur", contact: "0712-5555555", distance: "5.0 km", lat: 21.1634, lng: 79.1023 },
  { name: "National Ambulance Service", address: "Nagpur City", contact: "108", distance: "On Call", lat: 21.1458, lng: 79.0882 }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    await Clinic.deleteMany();
    await Symptom.deleteMany();
    await Emergency.deleteMany();
    await Clinic.insertMany(clinics);
    await Symptom.insertMany(symptoms);
    await Emergency.insertMany(emergencies);
    console.log('Seed data inserted successfully!');
    mongoose.connection.close();
  })
  .catch(err => console.log(err));