import { shuffle } from "./data.js";

// Each chapter follows the messenger through three decisions.
const chapters = [
  [
    [
      "Hello! What is your name?",
      "My name is Nino.",
      "I'm from Tbilisi.",
      "It's morning.",
      "გაგეცანი, ნინო! ახლა კარიბჭესთან წავიდეთ.",
    ],
    [
      "The gate is closed. Do you have the key?",
      "Yes, here it is.",
      "It's a big gate.",
      "Hello, my friend.",
      "გასაღები მოერგო! კარი გაიღო.",
    ],
    [
      "Where is the king?",
      "He is in the garden.",
      "He is my friend.",
      "He is very happy.",
      "მეფე ბაღში ვიპოვეთ და წერილი გადავეცით.",
    ],
  ],
  [
    [
      "We need to cross the river. The bridge is broken.",
      "Let's take a boat.",
      "Let's cross the bridge.",
      "Let's buy a horse for the bridge.",
      "ნავით მეორე ნაპირზე გადავედით.",
    ],
    [
      "The castle is east of here. Which way should we go?",
      "Towards the sunrise.",
      "Towards the sunset.",
      "Back across the river to the west.",
      "აღმოსავლეთით ციხესიმაგრე გამოჩნდა.",
    ],
    [
      "The guard wants to see our letter. What should we do?",
      "Show it to him.",
      "Hide it from him.",
      "Ask him to write it.",
      "მცველმა წერილი იცნო და შეგვიშვა.",
    ],
  ],
  [
    [
      "We have until noon to reach the tower. It's eleven now.",
      "We have an hour left.",
      "We missed the deadline.",
      "We can wait until evening.",
      "ერთი საათი დაგვრჩა. მოკლე გზა ავირჩიოთ.",
    ],
    [
      "The forest path takes 40 minutes. The road takes twice as long.",
      "Take the forest path.",
      "Take the road to save time.",
      "Wait half an hour before setting off.",
      "კოშკთან ოცი წუთით ადრე მივედით.",
    ],
    [
      "Only the captain may open this letter. He's on his way.",
      "I'll keep it sealed until he arrives.",
      "I'll read it to the guards.",
      "I'll open it to check the seal.",
      "კაპიტანმა დალუქული წერილი დროულად მიიღო.",
    ],
  ],
  [
    [
      "The council will meet unless the pass is blocked. Scouts say it's clear.",
      "The meeting should go ahead.",
      "The meeting has been cancelled.",
      "The pass must be closed.",
      "უღელტეხილი ღიაა. საბჭო შეიკრიბება.",
    ],
    [
      "We can enter provided we leave our weapons outside.",
      "Let's hand our swords to the guard.",
      "We must carry our swords inside.",
      "Entry is forbidden even without weapons.",
      "იარაღი მცველს ჩავაბარეთ და დარბაზში შევედით.",
    ],
    [
      "The queen would rather hear a summary than the entire report.",
      "I'll outline the main points.",
      "I'll read every line aloud.",
      "I'll postpone the report indefinitely.",
      "დედოფალმა მოკლე მოხსენება მოისმინა.",
    ],
  ],
  [
    [
      "The envoy stopped short of rejecting our proposal. How should I report it?",
      "He left room for negotiation.",
      "He dismissed it outright.",
      "He accepted it unconditionally.",
      "მოლაპარაკების გაგრძელება ჯერ კიდევ შესაძლებელია.",
    ],
    [
      "He insists that any concession be reciprocal.",
      "Both sides must give something up.",
      "Only we must compromise.",
      "He rules out compromise altogether.",
      "ორივე მხარე დათმობაზე წავიდა.",
    ],
    [
      "The treaty is subject to ratification by both courts.",
      "It still requires formal approval.",
      "It took effect upon signature alone.",
      "Either court may ratify it for both.",
      "ორივე სამეფო კარმა ხელშეკრულება დაამტკიცა.",
    ],
  ],
];
export function embassy(level) {
  return chapters[level].map(([prompt, solution, a, b, epilogue], index) => ({
    type: "dialogue",
    id: index,
    prompt,
    solution,
    epilogue,
    options: shuffle([solution, a, b]),
  }));
}
