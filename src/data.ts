import { Course, Faculty, TopperResult, Testimonial, GalleryItem, FAQItem } from './types';

export const BUSINESS_INFO = {
  name: "A+ Institute",
  shortDescription: "Premium Tuition & Coaching Center for Classes 6 to 12. Providing CBSE & State Board coaching in Ludhiana with a high-success curriculum.",
  address: {
    line1: "Near Baltaaz Sweets,",
    line2: "Opp. Kehal Clinic, Link Road, Street No. 10,",
    line3: "Mullanpur Dakha, Ludhiana, Punjab – 141101"
  },
  phone: "+91 84015 48586",
  phoneUrl: "tel:+918401548586",
  whatsappUrl: "https://wa.me/918401548586?text=Hello%20A%20Plus%20Institute,%20I%20want%20admission%20details.",
  whatsappBase: "https://wa.me/918401548586",
  googleMapsEmbed: `<iframe src="https://www.google.com/maps?q=Near+Baltaaz+Sweets,+Opp+Kehal+Clinic,+Mullanpur+Dakha,+Ludhiana&output=embed" width="100%" height="260" style="border:0;border-radius:18px;" loading="lazy"></iframe>`
};

export const COURSES_DATA: Course[] = [
  // Middle School (Class 6-8)
  {
    id: "middle-school-comprehensive",
    title: "Middle School Support (Classes 6 - 8)",
    category: "6-8",
    categoryLabel: "Class 6–8 (Foundation)",
    duration: "1 Year Academic Session",
    badge: "Most Popular",
    description: "Build a rock-solid conceptual base in Mathematics, Science, English, and Social Science. Ideal for transitioning from primary to high school analytical thinking.",
    features: [
      "Daily interactive conceptual tutoring",
      "Regular doubt-solving sessions & homework help",
      "Weekly diagnostic practice tests",
      "Strong emphasis on mental math & grammar"
    ]
  },
  // High School (Class 9-10)
  {
    id: "board-prep-class-9-10",
    title: "High School Board Foundation (Classes 9 & 10)",
    category: "9-10",
    categoryLabel: "Class 9–10 (Board Prep)",
    duration: "1 Year Academic Session",
    badge: "Board Prep",
    description: "Rigorous training for board exam confidence. Covers NCERT thoroughly with deep focus on Physics, Chemistry, Biology, Mathematics, and English grammar.",
    features: [
      "Complete coverage of CBSE & PSEB syllabus",
      "Past 10 years board paper solving & pattern drills",
      "Bi-weekly mock board examinations",
      "Time management & answer presentation tips"
    ]
  },
  // Senior Secondary Science (Class 11-12)
  {
    id: "senior-science-medical-nonmedical",
    title: "Senior Secondary Science (Classes 11 & 12)",
    category: "11-12",
    categoryLabel: "Class 11–12 (Science / Commerce / Arts)",
    duration: "1 & 2 Year Programs",
    badge: "Expert Led",
    description: "Comprehensive coaching for Medical (PCB) and Non-Medical (PCM) streams. Simplifies complex theories and equations with numerical problem-solving excellence.",
    features: [
      "In-depth Physics, Chemistry, Math & Biology",
      "Detailed notes, derivations & formulas sheets",
      "Rigorous school board answer blueprinting",
      "Regular testing on board and foundation patterns"
    ]
  },
  // Senior Secondary Commerce (Class 11-12)
  {
    id: "senior-commerce-accts-eco",
    title: "Senior Secondary Commerce (Classes 11 & 12)",
    category: "11-12",
    categoryLabel: "Class 11–12 (Science / Commerce / Arts)",
    duration: "1 & 2 Year Programs",
    badge: "High Scoring",
    description: "Master the fundamentals of Financial Accounting, Macro & Micro Economics, and Business Studies. Gain deep analytical skills for school and board examinations.",
    features: [
      "Step-by-step numerical ledger & balance sheet workouts",
      "Simplified Economic graph analysis & model papers",
      "Weekly assignments with board marking evaluation",
      "Quick summary revision capsules"
    ]
  },
  // Foundation
  {
    id: "foundation-olympiad",
    title: "Junior Olympiad & NTSE Foundation",
    category: "foundation",
    categoryLabel: "Foundation Support",
    duration: "Ongoing Guidance",
    badge: "Advanced",
    description: "Specialized foundation curriculum to sharpen Logical Reasoning, Mental Ability, and advanced Science/Math concepts for school scholarship exams.",
    features: [
      "Olympiad style multi-conceptual questions",
      "Advanced quantitative aptitude training",
      "Analytical and abstract reasoning worksheets",
      "Prepares school students for future national tests"
    ]
  }
];

export const FACULTY_DATA: Faculty[] = [
  {
    id: "fac-1",
    name: "Prof. Harmeet Singh",
    subject: "Mathematics (Class 9-12)",
    experience: "12+ Years",
    qualification: "M.Sc. Mathematics, B.Ed",
    rating: 5.0,
    avatarBg: "from-blue-500 to-indigo-600"
  },
  {
    id: "fac-2",
    name: "Dr. Ananya Sharma",
    subject: "Chemistry & Biology (Class 10-12)",
    experience: "9+ Years",
    qualification: "Ph.D. Chemistry",
    rating: 4.9,
    avatarBg: "from-teal-400 to-emerald-500"
  },
  {
    id: "fac-3",
    name: "Er. Ramanpreet Singh",
    subject: "Physics & Science (Class 8-12)",
    experience: "8+ Years",
    qualification: "B.Tech, M.Tech (ECE)",
    rating: 4.9,
    avatarBg: "from-orange-400 to-rose-500"
  },
  {
    id: "fac-4",
    name: "Ms. Jasmine Kaur",
    subject: "English & Social Studies (Class 6-10)",
    experience: "7+ Years",
    qualification: "M.A. English Literature, B.Ed",
    rating: 4.8,
    avatarBg: "from-pink-400 to-purple-500"
  }
];

export const TOPPERS_DATA: TopperResult[] = [
  {
    id: "top-1",
    studentName: "Gurpreet Singh",
    score: "98.2%",
    achievementBadge: "CBSE Class 10 Topper",
    className: "Class 10 Board",
    board: "CBSE",
    comment: "Scored 100/100 in Mathematics. Regular practice tests and personalized attention from A+ teachers made this achievable!"
  },
  {
    id: "top-2",
    studentName: "Navreet Kaur",
    score: "97.4%",
    achievementBadge: "PSEB Class 12 Science Topper",
    className: "Class 12 Medical",
    board: "PSEB",
    comment: "The conceptual clarity provided in Physics and Chemistry was unmatched. Weekly test feedback pointed out my weak areas."
  },
  {
    id: "top-3",
    studentName: "Jashanpreet Sandhu",
    score: "96.8%",
    achievementBadge: "CBSE Class 12 Commerce Topper",
    className: "Class 12 Commerce",
    board: "CBSE",
    comment: "Accounting became my favorite subject thanks to Harmeet Sir's unique problem-solving grids. Highly recommend A+!"
  },
  {
    id: "top-4",
    studentName: "Mehakpreet Kaur",
    score: "+25% Rise",
    achievementBadge: "Class 9 Improvement Award",
    className: "Class 9 Support",
    board: "CBSE",
    comment: "Rose from 68% in mid-term school exams to 93% in final exams. The personalized doubt sessions turned my fear into confidence."
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "test-1",
    name: "Sukhdev Singh",
    role: "Parent",
    text: "We were worried about our son's board preparations in Class 10. The teacher support at A+ Institute is extraordinary. He not only scored 95% in CBSE but also developed a genuine interest in Science and Mathematics.",
    rating: 5,
    classNameOrRelation: "Parent of Sukhman Sandhu (Class 10)"
  },
  {
    id: "test-2",
    name: "Arshdeep Kaur",
    role: "Student",
    text: "The batch sizes at A+ are optimized, meaning every student gets individual attention. Raman Sir's Physics derivations sheets are incredibly easy to revise. Best tuition classes in Mullanpur Ludhiana region!",
    rating: 5,
    classNameOrRelation: "Class 12 Science Student"
  },
  {
    id: "test-3",
    name: "Manpreet Grewal",
    role: "Parent",
    text: "A+ Institute has an amazing ecosystem. They share direct updates with parents, keep track of test scores, and counsel children with complete patience. It is highly trusted school tuition in our neighborhood.",
    rating: 5,
    classNameOrRelation: "Parent of Japji Grewal (Class 8)"
  },
  {
    id: "test-4",
    name: "Simranjeet Singh",
    role: "Student",
    text: "I joined A+ in Class 11 and stayed through Class 12. The Commerce team is top-notch. They make complex Accountancy simple and help us solve double-entry balance sheets quickly.",
    rating: 5,
    classNameOrRelation: "Class 12 Commerce Student"
  }
];

export const GALLERY_DATA: GalleryItem[] = [];
// All gallery images are now real campus photos managed as local imports in Gallery.tsx

export const FAQ_DATA: FAQItem[] = [
  {
    id: "faq-1",
    question: "Which classes do you coach at A+ Institute?",
    answer: "A+ Institute is strictly a dedicated tuition and coaching center for school students in Class 6, 7, 8, 9, 10, 11, and 12. We support all core academic streams: Science, Commerce, and Arts.",
    category: "general"
  },
  {
    id: "faq-2",
    question: "Do you support both CBSE and PSEB (State Board)?",
    answer: "Yes! Our curriculum is thoroughly aligned with the latest NCERT syllabus guidelines. We cater to CBSE and PSEB Board students, providing specialized mock tests, past paper analysis, and answer presentation tricks.",
    category: "courses"
  },
  {
    id: "faq-3",
    question: "Where is the institute located in Mullanpur, Ludhiana?",
    answer: "We are located at Link Road, Street No. 10, Mullanpur Dakha, Ludhiana, Punjab – 141101, directly opposite Kehal Clinic and near Baltaaz Sweets.",
    category: "general"
  },
  {
    id: "faq-4",
    question: "What is the teacher-to-student ratio in batches?",
    answer: "We maintain optimal batch sizes (maximum 20-25 students per batch) to ensure that every student gets individual attention, personal monitoring, and active feedback during homework checking.",
    category: "admissions"
  },
  {
    id: "faq-5",
    question: "How do parents track their child's academic progress?",
    answer: "We believe in complete transparency. We share test score reports with parents after every weekend exam, conduct regular Parent-Teacher Meetings (PTMs), and reach out directly in case of student absence.",
    category: "admissions"
  },
  {
    id: "faq-6",
    question: "Are there separate batches for medical and commerce streams in Class 11-12?",
    answer: "Yes. Classes 11 and 12 have distinct batches categorized by streams: Medical (Physics, Chemistry, Biology), Non-Medical (Physics, Chemistry, Math), and Commerce (Accounts, Economics, Business Studies).",
    category: "courses"
  }
];

export const TIMELINE_STEPS = [
  {
    step: "01",
    title: "Submit Inquiry",
    desc: "Fill our simple quick admission form online or drop a quick WhatsApp text to our counselors.",
    icon: "MessageSquare"
  },
  {
    step: "02",
    title: "Free Counseling & Assessment",
    desc: "Visit the center with the student for an academic assessment and stream orientation by expert faculty.",
    icon: "Users"
  },
  {
    step: "03",
    title: "Demo Class",
    desc: "Attend 2 complimentary interactive demo classes to experience our premium teaching methodology firsthand.",
    icon: "BookOpen"
  },
  {
    step: "04",
    title: "Batch & Course Selection",
    desc: "Finalize standard batch timings that complement the student's school hours.",
    icon: "Layers"
  },
  {
    step: "05",
    title: "Secure Enrollment",
    desc: "Complete the offline registration and begin the exciting path toward academic excellence!",
    icon: "CheckCircle"
  }
];
