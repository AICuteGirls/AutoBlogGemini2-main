
export interface ProgramModule {
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  link: string;
  text: string;
  avatar: string;
}

export interface PricingTier {
  name: string;
  features: string;
  priceEarly: number;
  priceRegular: number;
}
