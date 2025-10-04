
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AliExpressReview {
  id: number;
  name: string;
  country: string; // Emoji flag
  rating: number; // 1-5
  date: string;
  reviewText: string;
  productImage?: string; // Optional image URL
}

export interface MetaAd {
    id: number;
    accountName: string;
    image: string;
    headline: string;
    copy: string;
}