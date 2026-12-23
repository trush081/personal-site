export interface Position {
  company: string;
  position: string;
  link: string;
  daterange: string;
  points: string[];
}

const positions: Position[] = [
  {
    company: 'Evolutyz',
    position: 'Technical Delivery Manager for Papa Johns',
    link: 'https://www.evolutyz.com/',
    daterange: 'June 2026 - Present',
    points: [
      "Lead the engineering team that builds, maintains and modernizes Papa Johns' delivery software",
      'Automated financial reporting and inventory tracking with AI',
      'Building reusable AI skills that handle routine work without custom code',
    ],
  },
  {
    company: 'Designs in Stone',
    position: 'Operations Technology Specialist',
    link: 'https://www.designsinstonetops.com/',
    daterange: 'September 2025 - June 2026',
    points: [
      'Helped modernize the technology at a small business so they could move faster and stay more organized',
    ],
  },
  {
    company: 'Papa Johns',
    position: 'Engineer',
    link: 'https://www.papajohns.com/',
    daterange: 'January 2023 - September 2025',
    points: [
      'Designed and coded scalable software solutions using Spring Boot and Google Cloud Platform',
      'Helped to guide and work with my team members and product team to design and create solutions',
    ],
  },
  {
    company: 'Brooksource',
    position: 'Consultant for Papa Johns',
    link: 'https://www.brooksource.com/',
    daterange: 'January 2022 - January 2023',
    points: [
      'Worked directly with principal and senior engineers who promoted career-lasting standards and ideals',
      'Maintained product quality through unit and functionality tests',
    ],
  },
  {
    company: 'Designs in Stone',
    position: 'CAD Specialist',
    link: 'https://www.designsinstonetops.com/',
    daterange: 'August 2021 - December 2021',
    points: [
      'Worked with AutoCAD to design granite countertops to fit customer needs',
    ],
  },
];

export default positions;
