// src/data/dummyData.js
// Day 4 Update: dummyReviews + dummySlots add kiye

// ============================================================
// DOCTORS DATA
// ============================================================
export const dummyDoctors = [
  {
    id: '1',
    name: 'Dr. Priya Sharma',
    speciality: 'Cardiologist',
    experience: 12,
    rating: 4.8,
    totalPatients: 1240,
    fee: 800,
    hospital: 'Apollo Hospital, Pune',
    about:
      'Dr. Priya Sharma is a senior cardiologist with 12 years of experience in treating heart diseases, hypertension, and cardiac emergencies. She has performed over 500 cardiac procedures and is known for her patient-first approach.',
    availableToday: true,
    avatar: null,
  },
  {
    id: '2',
    name: 'Dr. Rajesh Mehta',
    speciality: 'Dermatologist',
    experience: 8,
    rating: 4.6,
    totalPatients: 980,
    fee: 600,
    hospital: 'Fortis Hospital, Mumbai',
    about:
      'Dr. Rajesh Mehta specialises in skin disorders, acne treatment, and cosmetic dermatology. He is known for his expertise in treating complex skin conditions with modern techniques.',
    availableToday: false,
    avatar: null,
  },
  {
    id: '3',
    name: 'Dr. Sunita Verma',
    speciality: 'General Physician',
    experience: 15,
    rating: 4.9,
    totalPatients: 3200,
    fee: 400,
    hospital: 'Medanta Hospital, Delhi',
    about:
      'Dr. Sunita Verma is a highly experienced general physician who handles a wide range of conditions from fever and infections to chronic diseases like diabetes and thyroid disorders.',
    availableToday: true,
    avatar: null,
  },
  {
    id: '4',
    name: 'Dr. Anil Kapoor',
    speciality: 'Neurologist',
    experience: 18,
    rating: 4.7,
    totalPatients: 870,
    fee: 1200,
    hospital: 'AIIMS, New Delhi',
    about:
      "Dr. Anil Kapoor is a renowned neurologist specialising in migraine, epilepsy, stroke management, and Parkinson's disease. He has published over 30 research papers in leading medical journals.",
    availableToday: true,
    avatar: null,
  },
  {
    id: '5',
    name: 'Dr. Meena Joshi',
    speciality: 'Orthopedic',
    experience: 10,
    rating: 4.5,
    totalPatients: 1100,
    fee: 900,
    hospital: 'Narayana Health, Bangalore',
    about:
      'Dr. Meena Joshi is an orthopedic surgeon specialising in joint replacement, sports injuries, and spine disorders. She has performed over 400 successful knee replacement surgeries.',
    availableToday: false,
    avatar: null,
  },
  {
    id: '6',
    name: 'Dr. Vikram Singh',
    speciality: 'Pediatrician',
    experience: 9,
    rating: 4.8,
    totalPatients: 2100,
    fee: 500,
    hospital: 'Rainbow Children Hospital, Hyderabad',
    about:
      'Dr. Vikram Singh is a dedicated pediatrician with expertise in newborn care, childhood immunisation, and developmental disorders. Parents trust him for his gentle approach with children.',
    availableToday: true,
    avatar: null,
  },
  {
    id: '7',
    name: 'Dr. Kavitha Nair',
    speciality: 'Psychiatrist',
    experience: 11,
    rating: 4.7,
    totalPatients: 760,
    fee: 1000,
    hospital: 'NIMHANS, Bangalore',
    about:
      'Dr. Kavitha Nair specialises in anxiety, depression, OCD, and schizophrenia. She uses evidence-based therapies and is known for her empathetic approach towards mental health.',
    availableToday: false,
    avatar: null,
  },
  {
    id: '8',
    name: 'Dr. Suresh Pillai',
    speciality: 'ENT Specialist',
    experience: 14,
    rating: 4.6,
    totalPatients: 1450,
    fee: 700,
    hospital: 'Amrita Institute, Kochi',
    about:
      'Dr. Suresh Pillai is an ENT specialist with expertise in hearing loss, sinusitis, throat disorders, and endoscopic sinus surgeries. He holds a Fellowship in Otology.',
    availableToday: true,
    avatar: null,
  },
  {
    id: '9',
    name: 'Dr. Deepa Ramachandran',
    speciality: 'Gynecologist',
    experience: 16,
    rating: 4.9,
    totalPatients: 2800,
    fee: 950,
    hospital: 'Cloudnine Hospital, Chennai',
    about:
      'Dr. Deepa Ramachandran is a senior gynecologist and obstetrician with expertise in high-risk pregnancies, infertility treatment, and laparoscopic surgeries.',
    availableToday: true,
    avatar: null,
  },
  {
    id: '10',
    name: 'Dr. Arjun Malhotra',
    speciality: 'Dentist',
    experience: 7,
    rating: 4.5,
    totalPatients: 1680,
    fee: 550,
    hospital: 'Smile Dental Clinic, Jaipur',
    about:
      'Dr. Arjun Malhotra specialises in cosmetic dentistry, dental implants, root canal treatment, and orthodontics. He is known for painless procedures and patient comfort.',
    availableToday: false,
    avatar: null,
  },
];

// ============================================================
// REVIEWS DATA — Day 4 mein DoctorProfile Reviews tab mein use hoga
// ============================================================
export const dummyReviews = [
  {
    id: '1',
    rating: 5,
    comment: 'Very thorough and patient. Explained everything clearly.',
    date: 'May 2026',
    patientName: 'Rahul K.',
  },
  {
    id: '2',
    rating: 4,
    comment: 'Good doctor but wait time was long.',
    date: 'April 2026',
    patientName: 'Sneha M.',
  },
  {
    id: '3',
    rating: 5,
    comment: 'Best cardiologist I have visited. Highly recommended.',
    date: 'March 2026',
    patientName: 'Amit S.',
  },
  {
    id: '4',
    rating: 3,
    comment: 'Decent consultation. Could explain more.',
    date: 'Feb 2026',
    patientName: 'Priya T.',
  },
  {
    id: '5',
    rating: 5,
    comment: 'Very professional. Made me feel comfortable.',
    date: 'Jan 2026',
    patientName: 'Karan L.',
  },
];

// ============================================================
// SLOTS DATA — Day 4 mein SlotPickerScreen mein use hoga
// ============================================================
export const dummySlots = [
  { id: 's1',  time: '09:00 AM', booked: false },
  { id: 's2',  time: '09:30 AM', booked: true  },
  { id: 's3',  time: '10:00 AM', booked: false },
  { id: 's4',  time: '10:30 AM', booked: false },
  { id: 's5',  time: '11:00 AM', booked: true  },
  { id: 's6',  time: '11:30 AM', booked: false },
  { id: 's7',  time: '02:00 PM', booked: false },
  { id: 's8',  time: '02:30 PM', booked: true  },
  { id: 's9',  time: '03:00 PM', booked: false },
  { id: 's10', time: '03:30 PM', booked: false },
  { id: 's11', time: '04:00 PM', booked: false },
  { id: 's12', time: '04:30 PM', booked: true  },
];
