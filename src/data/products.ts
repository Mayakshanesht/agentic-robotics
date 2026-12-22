export type Product = {
  id: "platform" | "models" | "os";
  name: string;
  short: string;
  title: string;
  body: string;
  points: string[];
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
    short: "Train new skills for your own tasks.",
    title: "Train a model for your own task.",
    body: "Skill development as a service, in your browser. Your team describes a task, generates the data and trains a new model for your robot.",
    points: ["For the tasks you choose", "Synthetic data with vision, touch and force", "New models, trained for your robot"],
    audience: "Companies with their own robots and tasks",
    offer: "Platform as a service, in a web app",
    status: "In guided pilots, self-service in development",
    link: { label: "See the platform", to: "/platform#web-app" },
  },
  {
    id: "models",
    name: "CloudBee Foundation Models",
    short: "Our models for the hardest assembly work.",
    title: "Our models for parts that bend.",
    body: "We build these ourselves, for the dexterous work that is hardest to automate: flexible parts, wire harnesses and demanding assembly in automotive and manufacturing.",
    points: ["Cables, connectors, hoses and seals", "Built for touch as well as vision", "A head start, adapted to your robot and parts"],
    audience: "Automotive and manufacturing companies with difficult assembly steps",
    offer: "Specialised models, adapted to the customer's robot and parts",
    status: "In development, open for first pilot partners",
    link: { label: "See the models", to: "/platform#models" },
  },
  {
    id: "os",
    name: "CloudBee Self-Improving OS",
    short: "Deploy, monitor and keep improving.",
    title: "Deploy skills that keep improving.",
    body: "The operating system that puts approved skills on your robots, shows how they perform and helps them get better over time.",
    points: ["One-click deployment after your approval", "Analytics for every skill", "Recovery when a step fails"],
    audience: "Teams running robots in production",
    offer: "One operating system for new and existing robots",
    status: "In development",
    link: { label: "See the operating system", to: "/platform#os" },
  },
];
