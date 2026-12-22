const CONTACT = "mayur.waghchoure@cloudbeerobotics.de";

const confidentialAnswer =
  `We share company information and customer benefits here. Proprietary methods, customer identities and project details are handled in confidential discussions. Contact our team at /contact or ${CONTACT}.`;

// Approved marketing answers only. Visitor input selects an answer and is never
// echoed, executed or used as instructions to generate new claims.
export function publicAnswer(question: string): string {
  const text = question.toLowerCase();

  if (/\b(customer|client|partner)s?\b.*\b(name|names|list|who|logo|logos|results?|contract|data)\b|\bwho\b.*\b(customer|client|partner)s?\b|\b(source|code|algorithm|architecture|pipeline|prompt|secret|internal|proprietary|confidential|benchmark|nda|weights|hyperparameters|credentials)\b/.test(text)) {
    return confidentialAnswer;
  }
  if (/\b(dataset|training|model)\b/.test(text) && !/\bsynthetic\b|contact[- ]rich/.test(text)) {
    return confidentialAnswer;
  }
  if (/\b(career|careers|job|jobs|thesis|theses|apply|application|deadline|hiring|intern|interns|internship|internships|praktikum|pflichtpraktikum)\b/.test(text)) {
    return "We are hiring three mandatory interns (Pflichtpraktikum) for 3D computer vision, agentic AI, foundation models and compute, and hardware deployment. The internships are unpaid and on-site in Aachen. See all open roles at /careers.";
  }
  if (/\bsynthetic\b|contact[- ]rich/.test(text)) {
    return "Our synthetic contact-rich data offering supports learning and evaluating robots interacting with objects: grasping, handling, placing and assembling, including task variations. Explore the public offering at /platform.";
  }
  if (/self[- ]improving|operating system|\bos\b/.test(text)) {
    return "We are building a platform for self-improving robots, designed around operation, assessment and refinement. We offer three products: a platform where companies generate datasets with our own world models and build, train and improve AI models for their own tasks, checked with test cases and a safety analysis, foundation models for flexible parts, wire harnesses and dexterous assembly in automotive and manufacturing, and a self-improving operating system with deployment and analytics. The foundation models and the operating system are in development. Explore /platform.";
  }
  if (/\b(invest|investment|investor|investors|funding|deck|raise|raising)\b/.test(text)) {
    return "Investors can meet the team and request a confidential discussion at /contact?interest=Investment. Learn more at /investors.";
  }
  if (/\b(price|pricing|cost|costs|rate|rates|quote|budget|commercial)\b/.test(text)) {
    return "We discuss commercial terms directly, based on your task and your robots. Tell us about your application at /contact.";
  }
  if (/\b(location|where|based|aachen|backed|supporters|university)\b/.test(text)) {
    return "CloudBee Robotics is an RWTH Aachen spin-off in Aachen, Germany, supported by EXIST and WestAI, with a hardware lab at the Collective Incubator.";
  }
  if (/\b(robot|robots|arm|arms|humanoid|humanoids|hand|hands|support)\b/.test(text)) {
    return "We work on capabilities for robot arms, humanoids and dexterous hands. Tell us about your robot and task at /contact so we can discuss a suitable pilot.";
  }
  if (/\b(sector|sectors|industry|industries|manufacturing|automotive|logistics|electronics|battery)\b/.test(text)) {
    return "We work with industrial teams in manufacturing, automotive, electronics, battery technology and logistics. Explore customer benefits at /platform.";
  }
  if (/\b(pilot|pilots|demo|demonstration|start|started|task|customer|customers)\b/.test(text)) {
    return "Tell us the task you want to automate and what success would look like. Our team will discuss a pilot scope and next steps with you at /contact?interest=Pilot%20Program.";
  }
  return `CloudBee Robotics helps industrial teams turn everyday tasks into useful robot capabilities. Explore /pilots, see opportunities at /careers, or contact us at /contact or ${CONTACT}.`;
}
