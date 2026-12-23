// The About page: an intro next to the photo, the places on the route, and the hobby cards.
export interface AboutIntro {
  markdown: string;
}

export interface Place {
  place: string;
  note?: string;
}

export interface Hobby {
  title: string;
  text?: string;
  link?: string;
}

export const aboutIntro: AboutIntro = {
  markdown: `I'm a Technical Delivery Manager at Evolutyz, contracted out to Papa Johns, where I lead the engineering team that builds and maintains their delivery software.

I spend most of my time automating stuff with AI, and I'm super eager to keep diving into new systems, repos, and tech.`,
};

// In the order they happened.
export const places: Place[] = [
  { place: 'Louisville', note: "Where I'm from" },
  { place: 'Lexington', note: 'University of Kentucky, College of Engineering' },
  { place: 'Dallas', note: '' },
  { place: 'Louisville', note: "And now I'm back" },
];

export const hobbies: Hobby[] = [
  { title: 'Building cool software', text: 'Like this site and Agenda.', link: '/projects' },
  { title: 'Reading', text: 'Always more books than I should at one time.', link: 'https://www.goodreads.com/trentonrush' },
  { title: 'Chess', text: 'Play me on Chess.com.', link: 'https://friend.chess.com/HxjE' },
  { title: 'Piano', text: 'Still learning.', link: '' },
  { title: 'House plants', text: 'Also still learning.', link: '' },
  { title: 'Travel', text: "I've been to Italy and Turkey, and I'd like to revisit both.", link: '' },
];
