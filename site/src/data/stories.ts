// Member stories: one source for the homepage cards and the story pages.
// Only facts already published on the site are used. No quotes have been invented:
// add a `quote` to a story when a member has approved one.

export type ChipKind = 'time' | 'plan' | 'save' | 'cash' | 'gift';
export type Chip = [ChipKind, string];

export type Block =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'figure'; src: string; alt: string; caption: string; float: 'left' | 'right' }
  | { type: 'aside'; title: string; items: Chip[] }
  | { type: 'cta'; text: string };

export interface Person {
  name: string;
  role: string;
  follow?: { label: string; href: string };
}

export interface Story {
  slug: string;
  cat: string;
  title: string;
  standfirst: string;
  teaser: string;
  bg: string;                 // card background scene, in /assets/img/stories/
  chips: Chip[];
  reach: string;
  people: Person[];
  preview: { src: string; alt: string }[];   // card portraits (square crops)
  hero: { src: string; alt: string; caption: string };
  quote?: { text: string; by: string };
  blocks: Block[];
}

const IMG = '/assets/img/stories/';

export const stories: Story[] = [
  {
    slug: 'palesa-and-mercury',
    cat: 'Founder → Music producer → Recruiter',
    title: 'She owned a guitar but never learned to play. Then she found Mercury.',
    standfirst:
      'A farming founder with no spare money and a tight schedule, and a music producer happy to teach, met on Time Xchange and paid each other in time.',
    teaser:
      'Palesa runs a farm business by day. Mercury, a music producer, teaches her guitar every week, paid in time. Could your spare hour unlock the thing you keep putting off?',
    bg: '/assets/img/stories/scene-farm-guitar.jpg',
    chips: [
      ['time', '1h weekly lessons'],
      ['plan', 'Gold: 1h a day for R300/month'],
      ['save', 'R500 a lesson outside the app'],
    ],
    reach:
      'Want to learn an instrument, or need a hand with a farm project? Message Palesa or Mercury in the Time Xchange app and see what you could exchange.',
    people: [
      {
        name: 'Palesa',
        role: 'Farming founder',
        follow: { label: 'Bread Africa, her farming business', href: 'https://www.breadafrica.co.za' },
      },
      {
        name: 'Mercury',
        role: 'Music producer',
        follow: { label: 'Instagram @spaceboymercury', href: 'https://www.instagram.com/spaceboymercury/' },
      },
    ],
    preview: [
      { src: IMG + 'real-palesa.webp', alt: 'Photo of Palesa' },
      { src: IMG + 'real-mercury.webp', alt: 'Photo of Mercury' },
    ],
    hero: {
      src: IMG + 'story-palesa-hero.webp',
      alt: 'Palesa kneeling in a field of cabbages, smiling at the camera',
      caption: 'Palesa on the farm she founded, where she works long days to grow it.',
    },
    blocks: [
      { type: 'h2', text: 'Long days, quiet evenings' },
      {
        type: 'p',
        text: 'Palesa founded a farming business and works long days to grow it. In the evenings she unwinds with music. She owns a guitar, but she had never learned to play.',
      },
      {
        type: 'figure',
        float: 'right',
        src: IMG + 'story-palesa-greenhouse.webp',
        alt: 'Palesa in a greenhouse, leaning in to smell a flowering plant',
        caption: 'Palesa among the plants.',
      },
      { type: 'h2', text: 'When the money is already working elsewhere' },
      {
        type: 'p',
        text: 'With her money invested in the farm, paying for lessons was hard to justify. She turned to Time Xchange, where she met Mercury, a music producer, who agreed to give her weekly guitar lessons in exchange for time.',
      },
      {
        type: 'figure',
        float: 'left',
        src: IMG + 'story-mercury-controller.webp',
        alt: 'Mercury at a music production controller in a studio',
        caption: 'Mercury, music producer, at work in his studio.',
      },
      { type: 'h2', text: 'How the exchange works' },
      {
        type: 'p',
        text: 'Her schedule is tight, so Palesa took the Time Xchange Gold membership for R300 a month. It gives her a 1-hour time allowance every day, more than enough for weekly lessons that would cost about R500 each outside the app.',
      },
      {
        type: 'aside',
        title: 'The numbers',
        items: [
          ['time', '1h weekly lessons'],
          ['plan', 'Gold: 1h a day for R300/month'],
          ['save', 'R500 a lesson outside the app'],
        ],
      },
      {
        type: 'figure',
        float: 'right',
        src: IMG + 'story-palesa-portrait.webp',
        alt: 'Palesa smiling, seated at a table in front of a plain wall',
        caption: 'Palesa, farming founder and guitar student.',
      },
      { type: 'h2', text: 'What Mercury did with his time' },
      {
        type: 'p',
        text: 'Mercury spent the time he earned with a recruitment specialist, who helped him land a side job that now funds his music production.',
      },
      {
        type: 'figure',
        float: 'right',
        src: IMG + 'story-mercury-studio.webp',
        alt: 'Mercury seated at a studio desk with a laptop and controller',
        caption: 'Mercury, whose side job now funds his music production.',
      },
      {
        type: 'p',
        text: 'One person’s evening hour became another person’s side income. Your skills and spare hours are the currency: whether you want to learn something new or grow what you already do, the first step is one message in the app.',
      },
      { type: 'cta', text: 'Start your own exchange. Download Time Xchange and list what you are good at.' },
    ],
  },
  {
    slug: 'vikie-and-abimbola',
    cat: 'Founder → Web developer',
    title: 'She had an idea and no budget. A developer built the prototype anyway.',
    standfirst:
      'Vikie could not stop thinking about her website idea. Abimbola turned it into a working prototype in exchange for time, and it helped her get the idea funded.',
    teaser:
      'Vikie had a website idea but no budget. Abimbola built a working prototype in exchange for time, and it helped her get the idea funded. Got an idea waiting?',
    bg: '/assets/img/stories/scene-laptop.jpg',
    chips: [
      ['time', 'Prototype paid in time'],
      ['gift', 'Gift: bottle of wine'],
      ['cash', 'Then a paid contract'],
    ],
    reach:
      'Have an idea but no budget yet? Message Abimbola or Vikie in the Time Xchange app and ask what a first booking could look like.',
    people: [
      { name: 'Vikie', role: 'Founder' },
      {
        name: 'Abimbola Ogundipe',
        role: 'Web developer',
        follow: { label: 'Abimbola on LinkedIn', href: 'https://www.linkedin.com/in/abimbola-ogundipe/' },
      },
    ],
    preview: [
      { src: IMG + 'real-victoria.webp', alt: 'Photo of Vikie' },
      { src: IMG + 'real-abimbola.webp', alt: 'Photo of Abimbola Ogundipe' },
    ],
    hero: {
      src: IMG + 'story-vikie-hero.webp',
      alt: 'Abimbola Ogundipe standing in front of a white car, hands clasped',
      caption: 'Abimbola Ogundipe, the web developer who built the first prototype.',
    },
    blocks: [
      { type: 'h2', text: 'An idea she couldn’t shake' },
      {
        type: 'p',
        text: 'Vikie had a website idea she could not stop thinking about, but no budget for it yet. She searched for a web developer on Time Xchange, and Abimbola Ogundipe responded.',
      },
      {
        type: 'figure',
        float: 'left',
        src: IMG + 'story-vikie-portrait.webp',
        alt: 'Vikie in a patterned head wrap and red-framed glasses',
        caption: 'Vikie, founder with an idea and no budget yet.',
      },
      { type: 'h2', text: 'One meeting' },
      {
        type: 'p',
        text: 'After just one meeting, Abimbola understood the concept and started building. Vikie kept her expectations low, since there was no money behind the idea yet.',
      },
      { type: 'h2', text: 'The surprise' },
      {
        type: 'p',
        text: 'Then, on a day she least expected it, Abimbola showed her a working prototype that brought the idea to life and helped her get it funded.',
      },
      {
        type: 'figure',
        float: 'right',
        src: IMG + 'story-abimbola-portrait.webp',
        alt: 'Abimbola Ogundipe seated in a blue jacket, overlooking the water and city skyline',
        caption: 'Abimbola, who turned a rough idea into a working prototype.',
      },
      { type: 'h2', text: 'Saying thank you' },
      {
        type: 'p',
        text: 'To celebrate, Vikie added a gift to the booking: a bottle of good wine.',
      },
      {
        type: 'aside',
        title: 'How it came together',
        items: [
          ['time', 'Prototype paid in time'],
          ['gift', 'Gift: bottle of wine'],
          ['cash', 'Then a paid contract'],
        ],
      },
      { type: 'h2', text: 'Beyond the prototype' },
      {
        type: 'p',
        text: 'Vikie kept Abimbola on the project with a paid contract, and together they have taken the website beyond her original vision.',
      },
      {
        type: 'p',
        text: 'Ideas often stall when money is the only way in. Time Xchange gives you another route: list what you are good at, find the person who needs it, and start building with your hours.',
      },
      { type: 'cta', text: 'Have an idea? Download Time Xchange and find the person who can start it with you.' },
    ],
  },
];

export const storyBySlug = (slug: string) => stories.find((s) => s.slug === slug);
