export type FeatureCard = {
  href: string;
  eyebrow: string;
  title: string;
  description: string;
};

export type PersonQuote = {
  name: string;
  relation: string;
  image: string;
  quote: string;
  reflection?: string;
  tags?: string[];
};

export type ValueStory = {
  value: string;
  title: string;
  situation: string;
  task: string;
  action: string;
  result: string;
  reflection: string;
};
