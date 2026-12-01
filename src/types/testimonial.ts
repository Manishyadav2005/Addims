export type TestimonialStatus = 'Published' | 'Draft';

export interface Testimonial {
  id: string;
  clientName: string;
  companyOrRole?: string;
  rating: number;
  review: string;
  status: TestimonialStatus;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}
