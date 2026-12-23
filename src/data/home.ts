// The homepage's opening lines and its four cards. Where each card sits on the map is in
// src/components/Home/route.ts.
const home = {
  headline: 'Technical Delivery Manager',
  intro: 'I deliver technical projects on time and build AI automation that streamlines how teams work.',
  card1Title: 'Resume',
  card1Text: 'My jobs, skills and education',
  card1Link: '/resume',
  card2Title: 'Projects',
  card2Text: 'Agenda, a trip planner I made, and this site',
  card2Link: '/projects',
  card3Title: 'About me',
  card3Text: 'Piano, chess, house plants, and too many books',
  card3Link: '/about',
  card4Title: 'Contact',
  card4Text: 'Email, LinkedIn and GitHub',
  card4Link: '/contact',
};

export type HomeContent = typeof home;

export default home;
