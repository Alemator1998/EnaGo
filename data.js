import rows from "./lexicon.json" with { type: "json" };
export const levels = ["A1", "A2", "B1", "B2", "C1"];
export const names = [
  "დამწყები",
  "საბაზისო",
  "საშუალო",
  "საშუალოზე მაღალი",
  "მაღალი",
];
export const starts = [0, 19, 38, 64, 88, 100];
export const unitLevel = (n) => starts.findLastIndex((i) => i <= n);
export const seq = (n, start = 0) =>
  Array.from({ length: n }, (_, i) => start + i);
export const levelUnits = (l) => seq(starts[l + 1] - starts[l], starts[l]);
export const sections = [
  "გაცნობა",
  "მოგზაურობა",
  "კარიერა",
  "ბიზნესი",
  "კვლევა",
];
export const tips = [
  "მარტივ აწმყო დროში I-ს მოსდევს ზმნის ძირითადი ფორმა. მაგალითად, I live in Tbilisi. მესამე პირის მხოლობით რიცხვში დაამატე -s. მაგალითად, Mia lives in Kutaisi.",
  "წარსულში დასრულებული მოქმედებისთვის გამოიყენე Past Simple. ზოგიერთ ზმნას ფორმა ეცვლება — take → took, buy → bought, find → found.",
  "Present Perfect აერთიანებს have ან has-ს და ზმნის მესამე ფორმას. გამოიყენე ის გამოცდილებაზე საუბრისას, როცა ზუსტ დროს არ ასახელებ.",
  "ვნებით გვარში ყურადღება მოქმედების შედეგზე გადადის. The path was blocked ნიშნავს, რომ გზა გადაკეტილი იყო. მოქმედი პირის დასახელება აუცილებელი არ არის.",
  "ფორმალურ მეტყველებაში პირობითი წინადადება ზოგჯერ იწყება Had-ით. Had we taken ნიშნავს იმავეს, რასაც If we had taken. საუბარია წარსულის წარმოსახვით ალტერნატივაზე.",
];
export const storyTitle = [
  "დედოფლის წერილი",
  "მტკვრის გადაკვეთა",
  "გორის ციხე",
  "ნისლი უღელტეხილზე",
  "ქუთაისის ზარები",
];
export const lines = [
  "I live in Tbilisi.",
  "My father makes swords.",
  "I work at the castle.",
  "A rider is at the gate.",
  "He has a letter for me.",
  "The letter is from the queen.",
  "I must go to Kutaisi.",
  "My horse is ready.",
  "We reached Mtskheta before sunset.",
  "I left my horse by the river.",
  "A baker gave me warm bread.",
  "He told me about the bridge.",
  "The river rose last night.",
  "The water swept the bridge away.",
  "We found a small boat.",
  "A fisherman took us across.",
  "We have finally reached Gori.",
  "The guards have closed the gates.",
  "They have heard rumours of an attack.",
  "I have shown them the royal seal.",
  "The captain invites us inside.",
  "He knows a path through the forest.",
  "If we leave now, we will reach the pass by dawn.",
  "Two archers have agreed to guide us.",
  "The mountain pass was hidden by fog.",
  "Our path was blocked by a fallen tree.",
  "A distant bell could be heard.",
  "We were welcomed by the monks.",
  "A map was spread across the table.",
  "The safest route was marked in red.",
  "We were warned against travelling alone.",
  "By sunrise the fog had lifted.",
  "Had we taken the main road, we would have arrived too late.",
  "The council was on the verge of declaring war.",
  "I entrusted the letter to the royal scribe.",
  "Only then did he break the seal.",
  "The queen urged both sides to negotiate.",
  "Despite their initial reluctance, the nobles agreed.",
  "A truce was proclaimed throughout the kingdom.",
  "Never had the bells of Kutaisi sounded so sweet.",
];
const translations = [
  "თბილისში ვცხოვრობ.",
  "მამაჩემი ხმლებს ამზადებს.",
  "ციხესიმაგრეში ვმუშაობ.",
  "კარიბჭესთან მხედარია.",
  "მას ჩემთვის წერილი აქვს.",
  "წერილი დედოფლისგანაა.",
  "ქუთაისში უნდა წავიდე.",
  "ჩემი ცხენი მზადაა.",
  "მცხეთაში მზის ჩასვლამდე ჩავედით.",
  "ცხენი მდინარესთან დავტოვე.",
  "მცხობელმა თბილი პური მომცა.",
  "მან ხიდის შესახებ მიამბო.",
  "წუხელ მდინარის დონემ აიწია.",
  "წყალმა ხიდი წაიღო.",
  "პატარა ნავი ვიპოვეთ.",
  "მეთევზემ მეორე ნაპირზე გადაგვიყვანა.",
  "როგორც იქნა, გორში ჩავედით.",
  "მცველებმა კარიბჭე დაკეტეს.",
  "მათ თავდასხმის შესახებ ჭორები გაიგეს.",
  "მათ სამეფო ბეჭედი ვაჩვენე.",
  "მეთაური შიგნით გვიწვევს.",
  "მან ტყეში გამავალი ბილიკი იცის.",
  "ახლავე თუ გავალთ, უღელტეხილს გამთენიისას მივაღწევთ.",
  "ორი მშვილდოსანი გამყოლობაზე დაგვთანხმდა.",
  "მთის უღელტეხილი ნისლში იყო გახვეული.",
  "გზა წაქცეულმა ხემ გადაგვიღობა.",
  "შორიდან ზარის ხმა ისმოდა.",
  "ბერებმა მიგვიღეს.",
  "მაგიდაზე რუკა გაშალეს.",
  "ყველაზე უსაფრთხო გზა წითლად იყო მონიშნული.",
  "გაგვაფრთხილეს, რომ მარტო არ გვემგზავრა.",
  "მზის ამოსვლისთვის ნისლი გაიფანტა.",
  "მთავარი გზით რომ წამოვსულიყავით, მეტისმეტად გვიან ჩავიდოდით.",
  "საბჭო ომის გამოცხადებას აპირებდა.",
  "წერილი სამეფო მწიგნობარს მივაბარე.",
  "მხოლოდ მაშინ გახსნა მან დალუქული წერილი.",
  "დედოფალმა ორივე მხარეს მოლაპარაკებისკენ მოუწოდა.",
  "თავდაპირველი ყოყმანის მიუხედავად, დიდებულები დათანხმდნენ.",
  "მთელ სამეფოში ზავი გამოცხადდა.",
  "ქუთაისის ზარებს არასდროს უჟღერიათ ასე ტკბილად.",
];
export const english = rows.map((r) => r[0]).concat(lines);
export const ka = rows.map((r) => r[1]).concat(translations);
export const ipa = rows.map((r) => r[2]);
const chapters = [
  "გაცნობა",
  "რიცხვები და დრო",
  "ოჯახი და ახლობლები",
  "საკვები და სასმელი",
  "ფერები და საყიდლები",
  "სახლი და ოფისი",
  "ქალაქში ორიენტაცია",
  "გზაში",
  "ამინდი და ბუნება",
  "სხეული და ჯანმრთელობა",
  "ხელოვნება და გართობა",
  "სპორტი",
  "სწავლა და სკოლა",
  "კომუნიკაცია",
  "ნაცვალსახელები და რაოდენობა",
  "წინადადების აგება",
  "ადამიანის აღწერა",
  "მოქმედებები და გეგმები",
  "სამუშაო და საზოგადოება",
  "მოგზაურობა",
  "საქმე და გრძნობები",
  "აზრის გამოხატვა",
  "წერა და აღწერა",
  "მასალები და რესურსები",
  "ყოველდღიური საუბარი",
  "ფული და ემოციები",
  "ქალაქის განვითარება",
  "მუზეუმი და მუსიკა",
  "კანონი და დასვენება",
  "ამბები და რჩევები",
  "სივრცე და ტანსაცმელი",
  "ანგარიში და შეფასება",
  "ფორმა და მდებარეობა",
  "შედარება და შემოქმედება",
  "ძალაუფლება და დანაშაული",
  "ქვეყნები და სიმდიდრე",
  "კავშირი და თავისუფლება",
  "ხმა და მასშტაბი",
  "კარიერა და განათლება",
  "ემოციები და ჯანმრთელობა",
  "ზრდა და ცვლილება",
  "შემთხვევები და რეაქციები",
  "ზომები და დაზღვევა",
  "ბუნება და სამართალი",
  "პოლიტიკა და უნივერსიტეტი",
  "მიღწევები და შეზღუდვები",
  "მოგზაურობა და ცერემონიები",
  "კონფლიქტი და შეჯიბრი",
  "რისკი და უსაფრთხოება",
  "ქსელები და ტექნოლოგიები",
  "ვაჭრობა და ურთიერთობები",
  "ტრანსპორტი და გარემო",
  "მედია და თხრობა",
  "ენერგია და უსაფრთხოება",
  "დასვენება და სპორტი",
  "ჯანმრთელობა და ჩვევები",
  "პროდუქტიულობა და დახმარება",
  "გამოთვლები და სამუშაო",
  "რაოდენობა და გაფრთხილება",
  "მარშრუტი და რესურსები",
  "შედარება და გარემო",
  "ისტორიული ადგილები",
  "სოციალური პრობლემები",
  "მოვლენების აღწერა",
  "ფინანსები და სამართალი",
  "პოლიტიკა და ბიზნესი",
  "არგუმენტები და ღირებულებები",
  "პროფესიული ურთიერთობა",
  "ეკონომიკა და გამოთვლები",
  "სესხი და ვალდებულებები",
  "კვლევა და გამოძიება",
  "წარმოება და ცვლილება",
  "კულტურა და დისკრიმინაცია",
  "ინტერნეტი და პროტესტი",
  "სტრატეგია და მედია",
  "პროექტები და დასაქმება",
  "კავშირი და გამოფენა",
  "ზედამხედველობა და საფრთხე",
  "ქალაქი და სოფელი",
  "გუნდები და ალიანსები",
  "მიზნები და ხარჯები",
  "მიზეზი და მნიშვნელობა",
  "სიუჟეტი და შეფასება",
  "კონტროლი და არჩევანი",
  "საზოგადოებრივი კამპანიები",
  "ცვლილებების აღწერა",
  "კინო და ხელოვნება",
  "არჩევანი და დილემა",
  "კვლევა და მტკიცებულებები",
  "დისკუსია და გავლენა",
  "ტენდენციები და პარამეტრები",
  "არგუმენტები და სტატისტიკა",
  "გამჭვირვალობა და ნდობა",
  "ტექნიკა და რეგულირება",
  "შეფასება და შედარება",
  "დაფინანსება და ტრანსპორტი",
  "საზოგადოება და სტრესი",
  "ტექნოლოგია და თემები",
  "აღდგენა და კლასიფიკაცია",
  "საზოგადოებრივი ცვლილებები",
];
export const unitName = (u) => chapters[u];
export const titleFor = (n) =>
  starts.includes(Math.floor(n / 5)) && n % 5 === 0
    ? sections[unitLevel(n / 5)]
    : english[n * 10] + " · " + english[n * 10 + 1];
export const clean = (s) =>
  s
    .toLowerCase()
    .replace(/[.!?,]/g, "")
    .trim()
    .replace(/\s+/g, " ");
export function shuffle(items) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function group(id) {
  if (id >= 5000) return seq(4, id - (id % 4));
  const start = id - (id % 10);
  return seq(4, start + Math.min(6, Math.floor((id - start) / 4) * 4));
}
export function question(type, id) {
  const deck = group(id);
  if (type === "forge") {
    const letters = shuffle(english[id]);
    if (letters.join("") === english[id]) letters.push(letters.shift());
    return { id, type, letters };
  }
  if (type === "trail") {
    const route = shuffle([
      id,
      ...shuffle(deck.filter((i) => i !== id)).slice(0, 2),
    ]);
    return { id, type, route, options: shuffle(deck) };
  }
  if (type === "pair")
    return { id, type, left: shuffle(deck), right: shuffle(deck) };
  if (type === "build") {
    const tokens = english[id].replace(/[.!?,]/g, "").split(" ");
    const extras = shuffle(
      [
        "have",
        "was",
        "you",
        "should",
        "of",
        "will",
        "in",
        "to",
        "an",
        "with",
      ].filter((w) => !tokens.includes(w)),
    ).slice(0, 2);
    return { type, id, options: shuffle([...tokens, ...extras]) };
  }
  return {
    type,
    id,
    options: shuffle([
      id,
      ...shuffle(deck.filter((i) => i !== id)).slice(0, 2),
    ]),
  };
}
export function plan(n) {
  const level = unitLevel(Math.floor(n / 5)),
    start = n * 10;
  const batch = seq(10, start);
  const tasks = batch.map((id, k) =>
    question(
      [
        "read",
        "reverse",
        "listen",
        "read",
        "reverse",
        "listen",
        "read",
        "reverse",
        "listen",
        level > 1 ? "type" : "read",
      ][k],
      id,
    ),
  );
  const forgeAt = [3, 6, 7, 4, 1, 9].filter(
    (k) => english[start + k].length >= 3,
  );
  if (forgeAt.length) {
    const slot = forgeAt[n % forgeAt.length];
    tasks[slot] = question("forge", start + slot);
  }
  const echoAt = [2, 5, 8][n % 3];
  tasks[echoAt] = question("echo", start + echoAt);
  tasks.splice(4, 0, question("pair", start));
  tasks.push(question("trail", start + 8), question("type", start + 4));
  if (n > starts[level] * 5)
    tasks.push(question("listen", start - 10 + (n % 10)));
  return tasks;
}
export function journal(level) {
  return seq(8, 5000 + level * 8).map((id, i) =>
    question(i % 2 === 0 ? "read" : "build", id),
  );
}
export function today(diff = 0) {
  const d = new Date();
  d.setDate(d.getDate() + diff);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-");
}
export function streak(days) {
  let a = days.includes(today()) ? 0 : 1,
    count = 0;
  while (days.includes(today(-a++))) count++;
  return count;
}
export const goals = [
  ["დააგროვე 30 XP", 9, "xp", 30],
  ["დაასრულე 3 გაკვეთილი", 11, "lessons", 3],
  ["უპასუხე სწორად 10-ჯერ", 10, "answers", 10],
];
export const initial = {
  name: "მოგზაური",
  xp: 0,
  diamonds: 100,
  hp: 5,
  done: 0,
  completed: [],
  saved: [],
  journals: [],
  unit: 0,
  claims: [],
  days: [],
  daily: {},
  errors: [],
  sound: true,
  motion: true,
  avatar: 5,
  owned: [5, 13, 15],
  chests: [],
};
