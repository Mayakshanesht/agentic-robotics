export type Product = {
  id: "platform" | "models" | "os";
  name: string;
  title: string;
  body: string;
  /** Who does the work with this product, in two or three words. */
  role: string;
  summary: string;
  audience: string;
  offer: string;
  status: string;
  link: { label: string; to: string };
};

/** The three products, outcome level only. Used on the homepage, the products page and the investor page. */
export const products: Product[] = [
  {
    id: "platform",
    name: "CloudBee Platform",
    title: "Train a model for your own task.",
    body: "We make skill development simple. We train our own world models, and you use them to generate datasets for your task. Then you build and train new AI models, and test cases with a safety analysis show when a skill is ready.",
    role: "You train, we make it simple",
    summary: "Skill development as a service, in your browser. We train our own world models. You use them to generate datasets, then build and train AI models for your task.",
    audience: "Companies with their own robots and tasks",
    offer: "Platform as a service: dataset generation with our own world models, model building and training, test cases and safety analysis",
    status: "In guided pilots, self-service in development",
    link: { label: "See the platform", to: "/platform#web-app" },
  },
  {
    id: "models",
    name: "CloudBee Foundation Models",
    title: "Our models for parts that bend.",
    body: "Our next goal is the dexterous work that is hardest to automate: assembly in automotive and manufacturing, above all flexible parts such as wire harnesses.",
    role: "Our focus and next goal",
    summary: "Our own models for dexterous assembly in automotive and manufacturing, above all flexible parts such as wire harnesses.",
    audience: "Automotive and manufacturing companies with difficult assembly steps",
    offer: "Specialised models, adapted to the customer's robot and parts",
    status: "In development, open for first pilot partners",
    link: { label: "See the models", to: "/platform#models" },
  },
  {
    id: "os",
    name: "CloudBee Self-Improving OS",
    title: "Deploy skills that keep improving.",
    body: "The operating system that puts approved skills on your robots, shows how they perform and helps them get better over time.",
    role: "Your robots run and improve",
    summary: "Deploys approved skills with one click. Analytics show how they perform, and every run helps them improve.",
    audience: "Teams running robots in production",
    offer: "One operating system with analytics, for new and existing robots",
    status: "In development",
    link: { label: "See the operating system", to: "/platform#os" },
  },
];
