export type Mission = {
  title: string;
  /** Exactly what the robot was told. */
  command: string;
  src: string;
  poster: string;
  alt: string;
  /** What the robot does, and the second at which it starts. */
  steps: { at: number; text: string }[];
};

export const stepAt = (m: Mission, time: number) => m.steps.reduce((now, s, i) => (time >= s.at ? i : now), 0);

const FETCH = "Take the red bottle from the desk next to the plant and put it on the table with the black robot arms.";
const FETCH_ALT = "A simulated humanoid picks up a red bottle from a desk and carries it to another table";

export const fetchMission: Mission = {
  title: "Fetch and deliver",
  command: FETCH,
  src: "/media/nav-fetch.mp4",
  poster: "/media/nav-fetch-poster.jpg",
  alt: FETCH_ALT,
  steps: [
    { at: 0, text: "Looks around" },
    { at: 8.4, text: "Walks to the bottle" },
    { at: 13.4, text: "Picks it up" },
    { at: 19.1, text: "Carries it over" },
    { at: 25.9, text: "Puts it down" },
  ],
};

export const findMission: Mission = {
  title: "Search and find",
  command: "Find the yellow toolbox.",
  src: "/media/nav-find.mp4",
  poster: "/media/nav-find-poster.jpg",
  alt: "A simulated humanoid searches an office and stops in front of a yellow toolbox",
  steps: [
    { at: 0, text: "Looks around" },
    { at: 5, text: "Does not see it, keeps searching" },
    { at: 17, text: "Has seen it, walks over" },
    { at: 25, text: "Stops in front of it" },
  ],
};

/** A shorter cut of the first task for the homepage. */
export const heroMission: Mission = {
  ...fetchMission,
  src: "/media/nav-hero.mp4",
  poster: "/media/nav-hero-poster.jpg",
  steps: fetchMission.steps.map((s, i) => ({ ...s, at: [0, 2.5, 6, 10.5, 14][i] })),
};
