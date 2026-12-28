export const nav = [
  "",
  "about",
  "players",
  "the-ranch",
  "instruction",
  "contact",
];
export const labels = [
  "Home",
  "The Teacher",
  "Players",
  "The Ranch",
  "Inside a Lesson",
  "Work With Rickey",
];
export const players = [
  [
    "Rachel Kuehn",
    "Wake Forest",
    "rachel",
    "Pelican Golf Club",
    "66 · 69 · 67 · 67",
    "Eleven under par. In November 2023, Rachel finished tied for 15th in an LPGA field while still an amateur. Rickey had been fielding questions about whether the women he taught could compete on tour. He posted her four scores.",
    "Years earlier, when Rachel earned North Carolina junior player of the year honors, Rickey singled out the change in her the moment competition began.",
    "https://www.tygajuniorgolf.org/blog/kuehn-and-bhatia-named-n-c-junior-players-of-the-year",
    "Junior golf archive",
  ],
  [
    "Amanda Sambach",
    "Virginia",
    "amanda",
    "Augusta National Women’s Amateur",
    "The invitation",
    "By the time Amanda held up this invitation, Rickey was already looking forward to their sixth trip around Amen Corner together.",
    "At the 2025 tournament, Amanda and Rickey had been working on a familiar miss. When she got stuck on the way down, the ball leaked right. She opened with six birdies and a 67.",
    "https://www.golfdigest.com/story/anwa2025-augusta-national-womens-amateur-amanda-sambach-virginia",
    "Read Golf Digest",
  ],
  [
    "Ellen Yu",
    "North Carolina",
    "ellen",
    "Inside a lesson",
    "Half speed",
    "Watch Ellen rehearse a change at half speed. At that pace she has time to feel where the club is and repeat the movement.",
    "In a series of three clips from November 2023, Rickey made a point about advanced players. They know when to slow down.",
    "https://www.instagram.com/p/CzyoxKBuiNA/",
    "Watch the lesson on Instagram",
  ],
];
export const pathFor = (p: string[]) =>
  "players/" + p[0].toLowerCase().replace(" ", "-");
export const routes = [...nav, ...players.map(pathFor)];
