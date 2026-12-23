export interface Project {
  title: string;
  subtitle?: string;
  link?: string;
  image?: string;
  date?: string;
  desc: string;
}

const data: Project[] = [
  {
    title: 'Agenda',
    link: 'https://agenda.trentonrush.com',
    desc: 'A trip planner I made for traveling with other people. You can ask Claude to change the plan for you.',
  },
  {
    title: 'trentonrush.com',
    link: 'https://github.com/trush081/personal-site',
    desc: 'This site. I have put my own spin on things, including one sign-in for my other apps.',
  },
];

export default data;
