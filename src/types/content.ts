export type Project = {
  slug: string;
  name: string;
  category: 'Computer vision' | 'Deep learning' | 'Systems' | 'Backend' | 'Audio ML';
  description: string;
  stack: string[];
  challenge: string;
  outcome: string;
  status: string;
  repository?: string;
  demo?: string;
  image?: { src: string; alt: string };
  diagram: 'vision' | 'transformer' | 'spikes' | 'cache' | 'backend' | 'audio';
};
