import React from "react";
import { asset } from "./common";
import {
  Crown,
  Castle,
  Shield,
  Swords,
  ScrollText,
  Feather,
  Heart,
  Smile,
  Frown,
  Ear,
  Music,
  Brain,
  MessageCircle,
  CircleHelp,
  Users,
  User,
  Baby,
  Sun,
  Cloud,
  Snowflake,
  CloudRain,
  Star,
  Moon,
  Mountain,
  Waves,
  Leaf,
  Flower2,
  Flame,
  Bird,
  Fish,
  Cat,
  Dog,
  Bug,
  Milk,
  Coffee,
  Soup,
  Utensils,
  Cake,
  Candy,
  Cherry,
  Banana,
  Egg,
  Carrot,
  Shirt,
  Store,
  Coins,
  Landmark,
  DoorOpen,
  Bed,
  Map as MapIcon,
  Compass,
  Ship,
  Car,
  Plane,
  TrainFront,
  Bus,
  Bike,
  Bell,
  Clock,
  Calendar,
  KeyRound,
  Lock,
  Gift,
  Package,
  Flag,
  School,
  BookOpen,
  Languages,
  Trophy,
  Medal,
  MapPin,
  Camera,
  Phone,
  Computer,
  Mail,
  Briefcase,
  Hospital,
  Eye,
  Hand,
  Footprints,
  Hourglass,
  Scale,
  Hammer,
  Paintbrush,
  Check,
  X,
  Plus,
  Minus,
} from "lucide-react";
const groups = [
  [Crown, "king queen princess prince royal kingdom"],
  [Castle, "castle palace tower"],
  [
    Shield,
    "guard protection protect defend defense safety security secure safe",
  ],
  [Swords, "battle war fight sword conflict military soldier army"],
  [
    ScrollText,
    "message document paper contract law agreement letter treaty text",
  ],
  [Feather, "write author poet poetry writer pen pencil"],
  [Heart, "heart love lovely dear beloved affection"],
  [
    Smile,
    "glad happy smile joy excited pleased pleasure cheerful friendly happiness",
  ],
  [Frown, "sad sorry unhappy lonely disappointment"],
  [Ear, "listen ear hear hearing sound"],
  [Music, "sing song music singer musical melody"],
  [
    Brain,
    "know knowledge believe thinking think thought idea memory remember mind intelligent intelligence",
  ],
  [
    MessageCircle,
    "tell answer speak say talk chat conversation discuss discussion speech",
  ],
  [CircleHelp, "why what question guess how ask"],
  [
    Users,
    "everyone anyone anybody someone people family group team crowd community population society public",
  ],
  [User, "man woman person boy girl lady guy individual"],
  [Baby, "child baby birth born childhood"],
  [Sun, "day sun afternoon summer bright light"],
  [Cloud, "cloud weather sky air"],
  [Snowflake, "winter snow ice frozen freeze cold"],
  [CloudRain, "rain storm"],
  [Star, "star special excellent"],
  [Moon, "dream sleep moon"],
  [Mountain, "mountain hill valley rock peak"],
  [Waves, "river sea lake ocean coast beach wave"],
  [Leaf, "leaf plant grass garden forest nature natural environment"],
  [Flower2, "flower rose spring"],
  [Flame, "fire burn hot heat warm smoke"],
  [Bird, "bird chicken wing"],
  [Fish, "fish fishing"],
  [Cat, "cat"],
  [Dog, "dog"],
  [Bug, "insect bug"],
  [Milk, "milk cream"],
  [Coffee, "coffee cup tea cafe drink"],
  [Soup, "soup bowl lunch dinner meal restaurant food"],
  [Utensils, "eat knife spoon fork kitchen cook dish breakfast"],
  [Cake, "cake birthday"],
  [Candy, "sweet candy chocolate sugar"],
  [Cherry, "fruit"],
  [Banana, "banana"],
  [Egg, "egg"],
  [Carrot, "carrot"],
  [Shirt, "shirt jacket clothes dress wear clothing coat cloth"],
  [Store, "store shop shopping market sell"],
  [
    Coins,
    "coin money price pay buy rich spend cost cash income wealth expensive salary dollar",
  ],
  [Landmark, "bank government court museum institution"],
  [DoorOpen, "door open enter exit"],
  [Bed, "bed bedroom hotel rest"],
  [MapIcon, "map geography region country"],
  [Compass, "direction travel journey trip north south east west"],
  [Ship, "ship boat sail"],
  [Car, "car taxi vehicle drive driver"],
  [Plane, "plane fly airport flight"],
  [TrainFront, "train railway subway"],
  [Bus, "bus"],
  [Bike, "bike bicycle"],
  [Bell, "bell ring alarm"],
  [Clock, "time hour minute second early late"],
  [
    Calendar,
    "week month year date today tomorrow yesterday monday tuesday wednesday thursday friday saturday sunday",
  ],
  [KeyRound, "key"],
  [Lock, "lock closed secret private"],
  [Gift, "gift present surprise"],
  [Package, "box package item"],
  [Flag, "flag nation national"],
  [
    School,
    "school student teacher class education learn study lesson university college",
  ],
  [BookOpen, "read reading library story novel"],
  [Languages, "language translate translation english"],
  [Trophy, "win winner prize success victory competition champion"],
  [Medal, "award medal achievement"],
  [MapPin, "location place address position"],
  [Camera, "photo picture camera image"],
  [Phone, "phone telephone call"],
  [Computer, "computer desktop machine"],
  [Mail, "mail email"],
  [Briefcase, "work business job career office"],
  [Hospital, "hospital doctor nurse sick health medical medicine"],
  [Eye, "eye see look watch sight view vision"],
  [Hand, "hand touch hold"],
  [Footprints, "walk foot step run"],
  [Hourglass, "wait period duration patience"],
  [Scale, "justice balance legal judge equality"],
  [Hammer, "tool construction build repair"],
  [Paintbrush, "paint brush art artist draw painting"],
  [Check, "yes correct right true agree"],
  [X, "no wrong false incorrect"],
  [Plus, "add plus increase"],
  [Minus, "decrease minus"],
];
const paintings =
  "hello name friend morning evening night welcome goodbye thanks please water bread apple house tree book".split(
    " ",
  );
const food =
  "soup tomato chicken potato salad dish cheese butter bean juice sugar milk cream fruit chocolate coffee tea egg biscuit candy banana cake rice meat fish".split(
    " ",
  );
const symbols = new Map(
  groups.flatMap(([icon, words]) => words.split(" ").map((w) => [w, icon])),
);
const pigments =
  "black white blue gray red purple green orange pink yellow brown".split(" ");
const numbers = new Map(
  "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand"
    .split(" ")
    .map((w, i) => [w, i <= 20 ? i : i === 29 ? 1000 : (i - 18) * 10]),
);
export function WordIcon({ word }) {
  const w = word.toLowerCase(),
    foodIndex = food.indexOf(w),
    index = foodIndex >= 0 ? foodIndex : paintings.indexOf(w),
    columns = foodIndex >= 0 ? 5 : 4,
    Symbol = symbols.get(w);
  if (index >= 0)
    return (
      <em aria-hidden="true" className={foodIndex >= 0 ? "miniature foodIcon" : "miniature"}>
        <img
          alt=""
          draggable={false}
          src={asset(foodIndex >= 0 ? "/food.webp" : "/miniatures.webp")}
          style={{
            width: columns * 100 + "%",
            height: columns * 100 + "%",
            left: -(index % columns) * 100 + "%",
            top: -Math.floor(index / columns) * 100 + "%",
          }}
        />
      </em>
    );
  if (pigments.includes(w))
    return (
      <em
        aria-hidden="true"
        className="wordSeal pigment"
        style={{ backgroundColor: w }}
      />
    );
  if (numbers.has(w))
    return (
      <em
        aria-hidden="true"
        className="wordSeal"
        data-numeral={numbers.get(w)}
      />
    );
  return Symbol ? (
    <em className="wordSeal" aria-hidden="true">
      <Symbol strokeWidth={1.85} />
    </em>
  ) : null;
}
