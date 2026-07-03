export interface Course {
  id: string;
  title: string;
  category: '6-8' | '9-10' | '11-12' | 'foundation';
  categoryLabel: string;
  duration: string;
  badge?: string;
  description: string;
  features: string[];
}

export interface Faculty {
  id: string;
  name: string;
  subject: string;
  experience: string;
  qualification: string;
  rating: number;
  avatarBg: string;
}

export interface TopperResult {
  id: string;
  studentName: string;
  score: string;
  achievementBadge: string;
  className: string;
  board: 'CBSE' | 'PSEB';
  comment: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: 'Student' | 'Parent';
  text: string;
  rating: number;
  classNameOrRelation: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'classroom' | 'event' | 'awards' | 'activity';
  imageUrl: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'courses' | 'admissions' | 'timings';
}

export interface AdmissionInquiry {
  name: string;
  phone: string;
  studentClass: string;
  message: string;
}
