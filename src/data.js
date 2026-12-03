// All the text on the site lives here. Edit this file to update your portfolio.

// Files in /public are served under the site's base path (/portfolio/).
const asset = (path) => import.meta.env.BASE_URL + path

export const profile = {
  name: 'Davin Chen',
  tagline:
    "a Cognitive Science student who builds clean, intuitive software. I care about how people actually use what I make, so every interaction should feel designed with intention.",
  resume: asset('resume.pdf'),
}

export const links = {
  email: 'davinatcollege@gmail.com',
  github: 'https://github.com/dayxchen',
  linkedin: 'https://www.linkedin.com/in/davin-chen-508594399/',
}

export const projects = [
  {
    // Lets other pages link straight to this card (/portfolio/#split).
    id: 'split',
    title: 'Split',
    date: 'Dec 2026',
    kind: 'iOS app',
    // A short silent teaser. It plays once when the card scrolls into view and rests on its last frame (the poster).
    video: asset('projects/split-teaser.mp4'),
    poster: asset('projects/split-teaser.jpg'),
    description:
      'An iPhone app for splitting a restaurant bill. Snap the receipt, tap who had what, and it shows what each person owes, with tax and tip shared fairly and every cent accounted for.',
    points: [
      'Reads receipts on the phone with Vision and a rule-based parser, tested against six messy real-world receipts',
      'Tax and tip shared in proportion to what each person ordered, rounded so the shares add up to the exact total',
      'Built in UIKit with MVVM and Core Data, covered by 138 tests in Swift Testing',
    ],
    tags: ['Swift', 'UIKit', 'Vision', 'Core Data', 'Swift Testing'],
    // A page on this site with the full story. Opens in the same tab.
    details: asset('split/'),
    links: [
      { label: 'Code', href: 'https://github.com/dayxchen/Split' },
    ],
  },
  {
    id: 'crave',
    title: 'Crave',
    date: 'Nov 2026',
    kind: 'Web app',
    // A short silent teaser. It plays once when the card scrolls into view and rests on its last frame (the poster).
    video: asset('projects/crave-teaser.mp4'),
    poster: asset('projects/crave-teaser.jpg'),
    description:
      "A group restaurant picker. Start a group, friends join with a 4-digit code, and everyone swipes on nearby places. When everyone likes the same spot, it's a match.",
    points: [
      'Live group sessions over Socket.IO, so joins, progress, nudges and votes update for everyone at once',
      'Swipe cards with drag physics, flick detection and a details sheet, designed mobile-first from Figma',
      'Built the React frontend with a teammate on the backend, tested end to end with Playwright',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'Socket.IO', 'Playwright'],
    // A page on this site with the full story. Opens in the same tab.
    details: asset('crave/'),
    links: [
      { label: 'Live demo', href: 'https://crave-app-ykml.onrender.com/' },
      { label: 'Code', href: 'https://github.com/colby-okazaki/crave' },
    ],
  },
  {
    id: 'flight-passport',
    title: 'Flight Passport',
    date: 'Sep 2026',
    kind: 'Web app',
    // A short silent teaser. It plays once when the card scrolls into view and rests on its last frame (the poster).
    video: asset('projects/flight-passport-teaser.mp4'),
    poster: asset('projects/flight-passport-teaser.jpg'),
    description:
      'A travel log for every flight you have taken. Add past flights, watch your routes light up on an interactive 3D globe, and attach photos from each trip.',
    points: [
      'Interactive 3D globe that draws each route between airports',
      'Flights grouped into trips, with photo uploads and travel stats',
      'Accounts and storage with Supabase, end-to-end tests with Playwright',
    ],
    tags: ['JavaScript', 'Three.js', 'Globe.gl', 'Supabase', 'Playwright'],
    details: asset('flight-passport/'),
    links: [
      { label: 'Live demo', href: 'https://dayxchen-flight-passport.vercel.app/' },
      { label: 'Code', href: 'https://github.com/dayxchen/Flight-Passport' },
    ],
  },
  {
    id: 'will-i-fly',
    title: 'Will I Fly',
    date: 'Aug 2026',
    kind: 'ML + web app',
    // A short silent teaser. It plays once when the card scrolls into view and rests on its last frame (the poster).
    video: asset('projects/will-i-fly-teaser.mp4'),
    poster: asset('projects/will-i-fly-teaser.jpg'),
    description:
      'A machine learning model that predicts whether a domestic flight will arrive late, using historical on-time records and weather data.',
    points: [
      'Trained on U.S. on-time performance data joined with weather at each airport',
      'Served through a FastAPI backend with a React frontend',
    ],
    tags: ['Python', 'scikit-learn', 'pandas', 'FastAPI', 'React'],
    details: asset('will-i-fly/'),
    links: [
      { label: 'Model code', href: 'https://github.com/dayxchen/Will-I-Fly' },
      { label: 'Frontend', href: 'https://github.com/dayxchen/will-i-fly-frontend' },
    ],
  },
]

export const moreProjects = [
  {
    title: 'De Anza Library Portal',
    description: 'Web portal for browsing and managing a library catalog, built in Python.',
    href: 'https://github.com/dayxchen/cis-28-final-project',
  },
]

export const about = {
  paragraphs: [
    "I'm Davin, a Cognitive Science student. I chose Cognitive Science because I'm drawn to the interaction between people and software.",
    'My coding journey started in high school with AP Computer Science A, and I have been hooked on software engineering ever since.',
    'To me, clean and intuitive software means nothing is cluttered and nothing is confusing. It should flow naturally from step to step, so you never have to stop and think about what to do next.',
  ],
  // Placeholder interests: swap these for your own.
  interests: [
    'Travel & flights',
    'How people think',
    'UI & UX design',
    'Machine learning',
  ],
}

// Project details pages (/split/, /crave/, /flight-passport/), drawn by components/ProjectPage.jsx.
// myPart items are [bold lead, the rest of the sentence]. theirPart and liveNote are optional.
// `id` matches the project card's id, so the page's back link can return to that card.
export const splitDetails = {
  id: 'split',
  title: 'Split',
  howTitle: 'From a crumpled receipt to who owes what',
  partSub: 'A solo project. I designed and built all of it.',
  designSub: 'Everyone pays exactly their share, and nobody does math at the table.',
  lede:
    'An iPhone app for splitting a restaurant bill. Snap the receipt, tap who had what, and see what everyone owes, down to the cent.',
  facts: [
    ['Role', 'Design and development'],
    ['Team', 'Solo project'],
    ['Timeline', 'Dec 2026'],
    ['Built with', 'Swift 6, UIKit, Vision, Core Data'],
  ],
  links: [
    { label: 'Code', href: 'https://github.com/dayxchen/Split' },
  ],
  liveNote: 'Not on the App Store. Run it in Xcode on an iPhone simulator.',
  video: asset('projects/split-teaser.mp4'),
  poster: asset('projects/split-teaser.jpg'),

  howItWorks: [
    'Scan the receipt, or pick a photo.',
    'Split reads the items, tax and total. Fix anything it got wrong and set the tip.',
    'Pick a person, then tap what they had. Shared items split evenly.',
    'See what each person owes and send it as a text.',
  ],

  myPart: [
    ['Every screen.', 'Six screens in UIKit, with dark mode, large text and VoiceOver support.'],
    ['Receipt parser.', 'Vision reads the text on the phone. My parser fixes misreads and sorts out items, tax, tip and total.'],
    ['Split math.', 'Its own Swift package, using Decimal so money never drifts by a fraction of a cent.'],
    ['Tests.', '138 of them, including six real-world receipts.'],
  ],

  design: [
    {
      title: 'Fair tax and tip',
      body: 'Shared by what each person ordered, not evenly. The steak pays more tip than the salad.',
    },
    {
      title: 'Every cent adds up',
      body: '$10 three ways is $3.34 + $3.33 + $3.33, and the extra cent doesn’t always land on the same person.',
    },
    {
      title: 'Tap to assign',
      body: 'Pick a person, then tap their items. One tap per item, and rows never move under your finger.',
    },
    {
      title: 'Mistakes get caught',
      body: 'A warning if the items don’t match the printed subtotal, and no summary until every item has an owner.',
    },
  ],
}

export const craveDetails = {
  id: 'crave',
  title: 'Crave',
  howTitle: 'From “where should we eat?” to a match',
  partSub: 'A team of two. I owned everything people see and tap.',
  designSub: 'From opening the app to swiping in under a minute.',
  lede:
    "A group restaurant picker. Everyone swipes on nearby places from their own phone, and it's a match when the whole group says yes.",
  facts: [
    ['Role', 'Front end and design'],
    ['Team', 'Me, plus Colby Okazaki on the back end'],
    ['Timeline', 'Oct to Nov 2026'],
    ['Built with', 'React 19, TypeScript, Vite, Socket.io'],
  ],
  links: [
    { label: 'Live demo', href: 'https://crave-app-ykml.onrender.com/' },
    { label: 'Code', href: 'https://github.com/colby-okazaki/crave' },
  ],
  liveNote: 'It runs on a free server, so the first load can take up to a minute.',
  video: asset('projects/crave-teaser.mp4'),
  poster: asset('projects/crave-teaser.jpg'),

  howItWorks: [
    'Start a group and share the 4-digit code. Friends join with just a nickname.',
    'The host sets distance, price and type of food, then starts the round.',
    'Everyone swipes on the same restaurants, on their own phone.',
    'When everyone likes the same place, every phone shows the match.',
  ],

  myPart: [
    ['Design and front end.', 'Designed in Figma, then built all 9 screens in React and TypeScript.'],
    ['Design system.', 'One theme file for colors, type and motion, plus 12 shared components.'],
    ['Swiping and motion.', 'The card drag and flick, the details sheet and the match celebration.'],
    ['Live connection.', 'Socket.io updates, with a queue so no swipe is lost on a bad connection.'],
  ],
  theirPart:
    'Colby built the back end: groups, restaurant data, matching and hosting. We agreed on the API together before either of us built much.',

  design: [
    {
      title: 'The card follows your finger',
      body: 'It tilts as you drag, a LIKE or NOPE stamp fades in, and the next card peeks out underneath.',
    },
    {
      title: 'Easy to commit, easy to undo',
      body: 'Drag past a quarter of the card or flick to decide. Anything less springs back.',
    },
    {
      title: 'Not everyone swipes',
      body: 'Buttons and arrow keys do the same thing, and a tap opens the details.',
    },
    {
      title: 'The match is the big moment',
      body: 'Full-screen color, confetti and a buzz, then straight to directions and hours.',
    },
  ],
}

export const flightPassportDetails = {
  id: 'flight-passport',
  title: 'Flight Passport',
  howTitle: 'From a flight number to a map of everywhere you’ve been',
  partSub: 'A solo project. I designed and built all of it.',
  designSub: 'Logging a flight takes seconds, and looking back feels like flipping through a passport.',
  lede:
    "A flight log. Enter a flight number and a date, and it saves the flight and maps everywhere you've flown on a 3D globe.",
  facts: [
    ['Role', 'Design and development'],
    ['Team', 'Solo project'],
    ['Timeline', 'Sep to Oct 2026'],
    ['Built with', 'JavaScript, Supabase, globe.gl'],
  ],
  links: [
    { label: 'Live demo', href: 'https://dayxchen-flight-passport.vercel.app/' },
    { label: 'Code', href: 'https://github.com/dayxchen/Flight-Passport' },
  ],
  liveNote: 'Sign in with Google or an email link. Your flights stay private.',
  video: asset('projects/flight-passport-teaser.mp4'),
  poster: asset('projects/flight-passport-teaser.jpg'),

  howItWorks: [
    'Sign in with Google or an email link.',
    'Enter a flight number and date. The app fills in the rest.',
    'Flights are grouped into trips, with room for photos.',
    'The globe draws every route, and Stats adds up your miles and countries.',
  ],

  myPart: [
    ['Every screen.', 'Sign-in, flights, globe, stats and photos, in light and dark mode.'],
    ['No framework.', 'Plain HTML, CSS and JavaScript, with no build step.'],
    ['Flight lookup.', 'Two flight APIs plus a bundled list of airports.'],
    ['Accounts and storage.', 'Supabase for sign-in, private flight data and photos.'],
  ],

  design: [
    {
      title: 'Flight numbers, typed any way',
      body: 'UA123, UAL123 and “ua 123” all work, and it checks a day either side in case of time zones.',
    },
    {
      title: 'Never a dead end',
      body: 'If an older flight can’t be found, a short form opens instead of an error.',
    },
    {
      title: 'Flights become trips',
      body: 'Connections, round trips and multi-city trips each group into one card automatically.',
    },
    {
      title: 'A globe that stays out of the way',
      body: 'It spins on its own, stops when you touch it, and holds still with reduced motion on.',
    },
  ],
}

export const willIFlyDetails = {
  id: 'will-i-fly',
  title: 'Will I Fly?',
  howTitle: 'From a flight number to a delay forecast',
  partSub: 'A solo project: the model, the API and the website.',
  designSub: 'A straight answer, with the reasons shown.',
  lede:
    'Enter a U.S. flight number and see how likely it is to land late, based on past flights and the weather right now.',
  facts: [
    ['Role', 'Machine learning and development'],
    ['Team', 'Solo project'],
    ['Timeline', 'Mar to Aug 2026'],
    ['Built with', 'Python, scikit-learn, SHAP, FastAPI, React'],
  ],
  links: [
    { label: 'Model code', href: 'https://github.com/dayxchen/Will-I-Fly' },
    { label: 'Frontend', href: 'https://github.com/dayxchen/will-i-fly-frontend' },
  ],
  video: asset('projects/will-i-fly-teaser.mp4'),
  poster: asset('projects/will-i-fly-teaser.jpg'),

  howItWorks: [
    'Enter a flight number like AA1002.',
    'The app finds the flight and the weather at its departure airport.',
    'A model trained on past U.S. flights gives the chance it lands 15+ minutes late.',
    'A breakdown shows what pushed that chance up or down.',
  ],

  myPart: [
    ['The model.', 'A Random Forest trained on U.S. on-time records matched with hourly weather.'],
    ['The API.', 'FastAPI: finds the flight, gets the weather, predicts and explains.'],
    ['The website.', 'A React search with live flight details and the “Why this prediction” breakdown.'],
  ],

  design: [
    {
      title: 'Show the why',
      body: 'SHAP turns each prediction into bars marked “More delay risk” or “Less delay risk”.',
    },
    {
      title: 'Plain names',
      body: 'The model sees cat__ORIGIN_STATE_ABR_CA. People see “Origin state: CA”.',
    },
    {
      title: 'Not fooled by on-time flights',
      body: 'Most flights land on time, so delayed ones count for more in training.',
    },
    {
      title: 'Small enough to ship',
      body: 'Trimmed from 389 MB to about 2 MB to fit on a serverless host.',
    },
  ],
}
