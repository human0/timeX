// Member stories: one source for the homepage cards and the story pages.
// Only facts that are published on the site, or on the member's own public pages, are used.
// Add a `quote` to a story only after the member has approved the wording.

export type ChipKind = 'time' | 'plan' | 'save' | 'cash' | 'gift';
export type Chip = [ChipKind, string];

export type Block =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'figure'; src: string; alt: string; caption: string; float: 'left' | 'right' }
  | { type: 'numbers'; title: string; intro: string; columns: [string, string]; rows: [string, string, string][]; note: string }
  | { type: 'cta'; text: string };

export interface Person {
  name: string;
  role: string;
  about: string;
  links: { label: string; href: string }[];
}

export interface Story {
  slug: string;
  cat: string;
  title: string;
  standfirst: string;
  teaser: string;
  bg: string;                                // card background scene
  chips: Chip[];                             // card labels only
  reach: string;
  people: Person[];
  preview: { src: string; alt: string }[];   // card portraits
  hero: { src: string; alt: string; caption: string };
  blocks: Block[];
}

const IMG = '/assets/img/stories/';

export const stories: Story[] = [
  {
    slug: 'palesa-and-mercury',
    cat: 'Farming founder → Music producer',
    title: 'She had always wanted to play. Now she plays every week.',
    standfirst:
      'Palesa grows a farming business by day and makes room for music in the evenings. A guitar that sat unused became a weekly lesson, when she and music producer Mercury found a way to trade skills instead of cash.',
    teaser:
      'Palesa grows a farming business by day. Every week, music producer Mercury teaches her guitar, paid for in time. Could a skill you already have open a door?',
    bg: '/assets/img/stories/scene-farm-guitar.jpg',
    chips: [
      ['time', 'Weekly lessons, paid in time'],
      ['plan', 'Gold: 1h a day for R300/month'],
      ['save', 'About R1,700 saved a month'],
    ],
    reach:
      'Want to learn an instrument, or need a hand with a project? Message Palesa or Mercury in the Time Xchange app and talk about what you could trade.',
    people: [
      {
        name: 'Palesa',
        role: 'Farming founder',
        about:
          'Her farming business, Bread Africa, works to make indigenous crops such as amaranth, bambara groundnut and sorghum commercially viable, with research, market development and technical support for farmers.',
        links: [
          { label: 'Visit Bread Africa', href: 'https://www.breadafrica.co.za/' },
          { label: 'Bread Africa on Instagram', href: 'https://www.instagram.com/bread_africa' },
        ],
      },
      {
        name: 'Mercury',
        role: 'Music producer',
        about:
          'Music producer, known as Spaceboy Mercury. His release “Rehab” is available on Spotify, Apple Music and Audiomack.',
        links: [
          { label: 'Listen to “Rehab”', href: 'https://push.fm/fl/rehabep' },
          { label: 'Follow on Instagram', href: 'https://www.instagram.com/spaceboymercury/' },
        ],
      },
    ],
    preview: [
      { src: IMG + 'real-palesa.webp', alt: 'Photo of Palesa' },
      { src: IMG + 'real-mercury.webp', alt: 'Photo of Mercury' },
    ],
    hero: {
      src: IMG + 'story-palesa-hero.webp',
      alt: 'Palesa kneeling in a field of cabbages, smiling at the camera',
      caption: 'Palesa, farming founder, in the field.',
    },
    blocks: [
      { type: 'h2', text: 'Long days, and music in the evenings' },
      {
        type: 'p',
        text: 'Palesa founded a farming business and works long days to grow it. When the day winds down, she likes to slow things down with music. She owns a guitar, but for a long time she had never learned to play it.',
      },
      {
        type: 'figure',
        float: 'right',
        src: IMG + 'story-palesa-greenhouse.webp',
        alt: 'Palesa in a greenhouse, leaning in to smell a flowering plant',
        caption: 'Palesa in the greenhouse.',
      },
      { type: 'h2', text: 'A teacher who was happy to trade' },
      {
        type: 'p',
        text: 'Her money was already working on the farm, so paid lessons felt out of reach. She joined Time Xchange and met Mercury, a music producer who agreed to teach her guitar every week, paid for in time instead of cash.',
      },
      {
        type: 'figure',
        float: 'left',
        src: IMG + 'story-mercury-controller.webp',
        alt: 'Mercury at a music production controller in a studio',
        caption: 'Mercury, music producer, at work in his studio.',
      },
      { type: 'h2', text: 'A plan that fits a full schedule' },
      {
        type: 'p',
        text: 'Palesa’s days are full, so she chose the Time Xchange Gold membership at R300 a month. It gives her an hour of time every day, which covers her weekly lessons. Lessons that would cost about R500 each elsewhere are paid in time instead.',
      },
      {
        type: 'numbers',
        title: 'The numbers: weekly guitar lessons',
        intro: 'What four one-hour lessons a month cost, with and without Time Xchange.',
        columns: ['Without Time Xchange', 'With Time Xchange'],
        rows: [
          ['Cost of each lesson', 'About R500, paid in cash', 'Paid in time'],
          ['Lessons each month (4 one-hour lessons)', 'About R2,000 in cash', 'R0 in cash for lessons'],
          ['Membership', 'None', 'Gold: R300 a month'],
          ['Total spent each month', 'About R2,000', 'R300'],
          ['Saved each month', '—', 'About R1,700'],
          ['Saved each year', '—', 'About R20,400'],
        ],
        note:
          'Estimate based on four one-hour lessons a month at about R500 each, and the Gold plan at R300 a month. Your costs will vary.',
      },
      {
        type: 'figure',
        float: 'right',
        src: IMG + 'story-palesa-portrait.webp',
        alt: 'Palesa smiling, seated at a table in front of a plain wall',
        caption: 'Palesa, farming founder and guitar student.',
      },
      { type: 'h2', text: 'What Mercury gained' },
      {
        type: 'p',
        text: 'Mercury spent the time he earned from teaching with a recruitment specialist, who helped him land a side job. That job now helps fund his music production, so the exchange grew beyond the lesson itself.',
      },
      {
        type: 'figure',
        float: 'right',
        src: IMG + 'story-mercury-studio.webp',
        alt: 'Mercury seated at a studio desk with a laptop and controller',
        caption: 'Mercury, whose side job now helps fund his music production.',
      },
      {
        type: 'p',
        text: 'This is what a healthy exchange looks like: two people with different skills, both better off, and both still close to their community. Your skills and spare hours can start something similar. The first step is one message in the app.',
      },
      { type: 'cta', text: 'Have a skill to share? Download Time Xchange and start your first exchange.' },
    ],
  },
  {
    slug: 'vikie-and-abimbola',
    cat: 'Founder → Web developer',
    title: 'She had an idea and no budget. A developer helped her build it anyway.',
    standfirst:
      'Vikie had a website idea she could not let go of, but no budget for it yet. Abimbola stepped in, built a working prototype in exchange for time, and helped her get the idea funded.',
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
      {
        name: 'Vikie',
        role: 'Founder',
        about: 'Founder with a website idea she was ready to build.',
        links: [],
      },
      {
        name: 'Abimbola Ogundipe',
        role: 'Web developer',
        about: 'Web developer who turns rough ideas into working prototypes.',
        links: [{ label: 'Connect on LinkedIn', href: 'https://www.linkedin.com/in/abimbola-ogundipe/' }],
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
      { type: 'h2', text: 'An idea she couldn’t let go of' },
      {
        type: 'p',
        text: 'Vikie kept coming back to a website idea, but she had no money set aside for it. She searched for a web developer on Time Xchange, and Abimbola Ogundipe replied.',
      },
      {
        type: 'figure',
        float: 'left',
        src: IMG + 'story-vikie-portrait.webp',
        alt: 'Vikie in a patterned head wrap and red-framed glasses',
        caption: 'Vikie, founder with an idea she was ready to build.',
      },
      { type: 'h2', text: 'One meeting, then a start' },
      {
        type: 'p',
        text: 'After just one meeting, Abimbola understood what Vikie wanted and started building. Vikie kept her expectations modest, since the idea had no funding yet, and Abimbola worked with that in mind.',
      },
      { type: 'h2', text: 'A surprise that opened doors' },
      {
        type: 'p',
        text: 'On a day she didn’t expect, Abimbola showed her a working prototype. It brought the idea to life and helped her get it funded.',
      },
      {
        type: 'figure',
        float: 'right',
        src: IMG + 'story-abimbola-portrait.webp',
        alt: 'Abimbola Ogundipe seated in a blue jacket, overlooking the water and city skyline',
        caption: 'Abimbola Ogundipe, who turned a rough idea into a working prototype.',
      },
      { type: 'h2', text: 'Saying thank you' },
      {
        type: 'p',
        text: 'To celebrate, Vikie added a small gift to the booking: a bottle of good wine.',
      },
      {
        type: 'numbers',
        title: 'The numbers: building the first version',
        intro: 'How the start-up cost of the prototype compared, with and without Time Xchange.',
        columns: ['Without Time Xchange', 'With Time Xchange'],
        rows: [
          ['Cash to build the prototype', 'Budget needed before any work starts', 'R0, paid in time'],
          ['Funding for the idea', 'Hard to find without a working prototype', 'The prototype helped get it funded'],
          ['Ongoing work', 'Not yet possible', 'Paid contract for the next stage'],
          ['Thank-you gift', 'Optional', 'A bottle of wine'],
        ],
        note:
          'The amounts for this project are not published. The table shows how the exchange changed the cost of getting started.',
      },
      { type: 'h2', text: 'Growing it together' },
      {
        type: 'p',
        text: 'Vikie kept Abimbola on the project with a paid contract. Together they have taken the website beyond her original vision, and what began as a favour became a working relationship built on trust.',
      },
      {
        type: 'p',
        text: 'Ideas often stall when money is the only way in. Time Xchange gives you another route: share what you are good at, find someone who needs it, and build something together, one hour at a time.',
      },
      { type: 'cta', text: 'Have an idea? Download Time Xchange and find the person who can start it with you.' },
    ],
  },
  {
    slug: 'kehinde-community-exchange',
    cat: 'Researcher → Policy adviser',
    title: 'Managing flourishing, not just suffering',
    standfirst:
      'Kehinde spent twelve years in the United Nations system working on climate risk and disaster management. Lockdown showed her who really keeps a community running, and why community exchange matters.',
    teaser:
      'Kehinde spent twelve years inside the UN system on climate risk and disaster management. Lockdown showed her who really keeps a community running, and why community exchange matters.',
    bg: 'linear-gradient(135deg, #4C1D95 0%, #7C3AED 55%, #C084FC 100%)',
    chips: [
      ['time', 'An hour is an hour'],
      ['plan', 'Care work made visible'],
      ['save', 'Built on community ties'],
    ],
    reach:
      'Have an idea about community exchange? Download Time Xchange and start the conversation.',
    people: [
      {
        name: 'Kehinde',
        role: 'PhD researcher and policy adviser',
        about:
          'Sixteen years of research and policy, twelve of them in the UN system in Bonn, focused on climate risk, adaptation, disaster management, sustainability and Indigenous knowledge.',
        links: [
          { label: 'Kehinde on LinkedIn', href: 'https://de.linkedin.com/in/kehinde-balogun-75b2ba14' },
        ],
      },
    ],
    preview: [{ src: IMG + 'real-kehinde.webp', alt: 'Photo of Kehinde' }],
    hero: {
      src: IMG + 'story-kehinde-hero.webp',
      alt: 'Kehinde smiling in a striped top and pale jacket against a plain wall',
      caption: 'Kehinde, PhD researcher and policy adviser.',
    },
    blocks: [
      { type: 'h2', text: 'Sixteen years of climate and policy work' },
      {
        type: 'p',
        text: 'For sixteen years Kehinde has worked on research and policy, mostly on climate risk, adaptation, disaster management and sustainability. Twelve of those years were inside the United Nations system in Bonn. She has written policy briefs, two of them for the G20, on how Indigenous knowledge can help move the world toward alternative economics.',
      },
      { type: 'h2', text: 'What lockdown made visible' },
      {
        type: 'p',
        text: 'Then 2020 happened. Covid-19 brought everything to the surface at once: mental health, physical health, and the question of what really keeps society working. The jobs that were prized were not the ones holding things together. Hands-on work like garbage removal became critical to society functioning. When people were locked down, nature began to restore itself in many places.',
      },
      {
        type: 'figure',
        float: 'right',
        src: IMG + 'story-kehinde-portrait.webp',
        alt: 'Kehinde smiling in a green top and patterned scarf, in front of a tiled wall',
        caption: 'Kehinde, PhD researcher and policy adviser.',
      },
      { type: 'h2', text: 'Managing flourishing, not just suffering' },
      {
        type: 'p',
        text: 'It became clear that the Indigenous people were right. Much of the modern system had been focused on managing suffering, while Indigenous ways of living focus on managing flourishing. They start from relationships: between people, and between people and the land.',
      },
      { type: 'h2', text: 'Why community exchange matters' },
      {
        type: 'p',
        text: 'When an hour of someone’s time is valued the same as anyone else’s, the care, skills and labour that hold a community together become visible. Time Xchange is a small, practical way to rebuild those bonds and to treat people as contributors, not only as consumers.',
      },
      {
        type: 'p',
        text: 'Kehinde’s doctoral research at the Universidade Católica Portuguesa looks at Indigenous connectedness and human flourishing. She also co-wrote an article with Himangana Gupta on reconnecting people and nature for wellbeing, published on Green Network Asia in November 2026.',
      },
      { type: 'cta', text: 'Community starts with an hour. Download Time Xchange and offer yours.' },
    ],
  },
];

export const storyBySlug = (slug: string) => stories.find((s) => s.slug === slug);
