// The homepage's opening lines and its four cards. Where each card sits on the map is in
// src/components/Home/route.ts.
const home = {
  headline: 'Technical Delivery Manager',
  intro: 'I deliver technical projects on time and build AI automation that streamlines how teams work.',
  card1Tag: 'Delivery',
  card1Title: 'Systems modernization',
  card1Text: 'Leading an engineering team as it modernizes delivery software.',
  card1Link: '/resume#experience',
  card2Tag: 'Automation',
  card2Title: 'AI-assisted reporting',
  card2Text: 'Automated financial reporting and inventory tracking with AI.',
  card2Link: '/resume#experience',
  card3Tag: 'Tool',
  card3Title: 'This site and Agenda',
  card3Text: 'A personal site and trip planner I built and run myself.',
  card3Link: '/projects',
  card4Tag: 'Process',
  card4Title: 'AI skills',
  card4Text: 'Building reusable AI skills that handle routine work without custom code.',
  card4Link: '/resume#skills',
};

export type HomeContent = typeof home;

export default home;
