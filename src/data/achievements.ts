// Little unlockables. Each fires once per visitor (saved in localStorage).
// How each one is triggered lives in src/components/Achievements.astro.
export interface Achievement {
  id: string;
  title: string;
  desc: string;
  /** Shown on the locked slot in the tracker. */
  hint: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: "completionist", title: "Completionist", desc: "Scrolled all the way back to 2006", hint: "Read every patch" },
  {
    id: "fine-print",
    title: "Read the fine print",
    desc: "Made it to the end of the resume",
    hint: "Finish the resume",
  },
  { id: "pet", title: "Pet the cats", desc: "Neeko and Sebastian approve", hint: "The support units like attention" },
  { id: "indecisive", title: "Indecisive", desc: "Switched themes 5 times", hint: "Can't pick a side" },
];
