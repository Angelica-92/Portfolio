export type SkillCategory = 'frontend' | 'ux';

import htmlIcon from '../assets/icons/skills/html5.svg';
import cssIcon from '../assets/icons/skills/css.svg';
import jsIcon from '../assets/icons/skills/js.svg';
import reactIcon from '../assets/icons/skills/react.svg';
import typeScriptIcon from '../assets/icons/skills/typescript.svg';
import figmaIcon from '../assets/icons/skills/figma.svg';
import codeIcon from '../assets/icons/skills/code.svg';
import chartIcon from '../assets/icons/skills/chart.svg';
import usersIcon from '../assets/icons/skills/users.svg';
import designIcon from '../assets/icons/skills/design.svg';

export type Skill = {
  id: number;
  name: string;
  icon: string;
  category: SkillCategory;
};

export const skills: Skill[] = [
  {
    id: 1,
    name: 'HTML',
    icon: htmlIcon,
    category: 'frontend',
  },
  {
    id: 2,
    name: 'CSS',
    icon: cssIcon,
    category: 'frontend',
  },
  {
    id: 3,
    name: 'JavaScript',
    icon: jsIcon,
    category: 'frontend',
  },
  {
    id: 4,
    name: 'React',
    icon: reactIcon,
    category: 'frontend',
  },
  {
    id: 5,
    name: 'TypeScript',
    icon: typeScriptIcon,
    category: 'frontend',
  },
  {
    id: 6,
    name: 'Vite',
    icon: codeIcon,
    category: 'frontend',
  },
  {
    id: 7,
    name: 'REST API',
    icon: codeIcon,
    category: 'frontend',
  },
  {
    id: 8,
    name: 'Performance',
    icon: chartIcon,
    category: 'frontend',
  },
  {
    id: 9,
    name: 'Figma',
    icon: figmaIcon,
    category: 'ux',
  },
  {
    id: 10,
    name: 'Adobe XD',
    icon: designIcon,
    category: 'ux',
  },
  {
    id: 11,
    name: 'Crazy Egg',
    icon: chartIcon,
    category: 'ux',
  },
  {
    id: 12,
    name: 'Empathy maps',
    icon: usersIcon,
    category: 'ux',
  },
  {
    id: 13,
    name: 'WCAG / accessibility',
    icon: usersIcon,
    category: 'ux',
  },
  {
    id: 14,
    name: 'A/B Test',
    icon: chartIcon,
    category: 'ux',
  },
  {
    id: 15,
    name: 'User interviews',
    icon: usersIcon,
    category: 'ux',
  }
];