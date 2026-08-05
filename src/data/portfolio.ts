import GroupShot from '@images/group-shot.png';
import PromoVideoThumbnail from '@images/promo-video-thumbnail.jpg';
import PromoVideoThumbnail2 from '@images/promo-video-thumbnail2.jpg';
import PromoVideoThumbnail3 from '@images/promo-video-thumbnail3.jpeg';
import Telescope from '@images/telescope.png';

type PortfolioImage = typeof GroupShot;

export interface PortfolioSection {
  title: string;
  text?: string;
  items?: string[];
  images?: Array<{ src: PortfolioImage; alt: string }>;
}

export interface PortfolioPage {
  title: string;
  eyebrow: string;
  intro: string;
  sections: PortfolioSection[];
}

export const portfolioPages: Record<string, PortfolioPage> = {
  about: {
    title: 'About me',
    eyebrow: 'Introduction',
    intro: 'I am a high school student passionate about mathematics, artificial intelligence, robotics, and scientific research. My journey began with robotics, where I discovered how software, engineering, and teamwork come together to solve real-world problems.',
    sections: [
      { title: 'How I work', text: 'I enjoy building projects that combine technical depth with practical impact, whether developing robot software, exploring AI-driven solutions, or participating in research and engineering competitions. I value leadership, collaboration, and continuous learning, and strive to create meaningful solutions while helping others grow alongside me.' },
      { title: 'Areas of interest', items: ['Mathematics', 'Artificial Intelligence', 'Robotics', 'Scientific Research', 'Software Development'] },
    ],
  },
  projects: {
    title: 'Featured projects',
    eyebrow: 'Selected work',
    intro: 'A few projects that reflect my interests and growth.',
    sections: [
      { title: 'AI for Computational Drug Discovery', text: 'Developing intelligent software that analyzes molecular information and assists early-stage drug discovery using artificial intelligence. This project combines Python, RDKit, molecular descriptors, and machine-learning techniques to explore computational approaches to drug discovery.' },
      { title: 'FRC Team Software', text: 'Designing reliable robot software for autonomous navigation, control systems, and competition performance. I develop with Java and WPILib while collaborating with mechanical and electrical teams.' },
      { title: 'Personal Portfolio', text: 'A continuously evolving place to document projects, research, leadership experiences, and the ideas I continue to explore.' },
    ],
  },
  research: {
    title: 'Research',
    eyebrow: 'Interdisciplinary exploration',
    intro: 'I am particularly interested in interdisciplinary research where mathematics, artificial intelligence, and engineering come together to solve meaningful problems.',
    sections: [{ title: 'Current interests', items: ['Artificial Intelligence', 'Computational Drug Discovery', 'Robotics Software', 'Computer Vision', 'Mathematical Modeling'] }],
  },
  experience: {
    title: 'Experience',
    eyebrow: 'Leadership & competition',
    intro: 'Competition, technical leadership, and team building have shaped the way I approach engineering challenges.',
    sections: [
      { title: 'FIRST Robotics Competition', items: ['FRC Team 10383 Robistim — Head of Software Department', 'Rookie All-Star Award (2025)', 'Marmara Regional Semifinalist (2026)', 'FRC Team Varank Canarys — Founding Captain'] },
      { title: 'Competitions & leadership', items: ['Mathematics Olympiad', 'Informatics Olympiad', 'TÜBİTAK', 'TEKNOFEST', 'World Robot Olympiad', 'FIRST LEGO League', 'Software Leadership, Mentoring, and Team Building'] },
    ],
  },
  education: {
    title: 'Education',
    eyebrow: 'Academic path',
    intro: 'My academic path combines formal study with programs focused on mathematics, technology, and cybersecurity.',
    sections: [
      { title: 'Schools & workshops', items: ['Şehit İlhan Varank Science High School, Istanbul, Turkey — Graduation year: 2029', 'Istanbul Fuat Sezgin Science & Art Center, Istanbul, Turkey — Graduation year: 2029', 'Deneyap Technology Workshop Maltepe, Istanbul, Turkey — Graduation year: 2025'] },
      { title: 'Courses, programs & certifications', items: ['AP Computer Science A — Score: 4', 'AP Calculus BC', 'AP Macroeconomics', 'AP Microeconomics', 'Nesin Mathematics Village', 'ITU Winter School', 'USC Pre-College Program: Introduction to Cybersecurity', 'Trinity College London Grade 8', 'Kaggle Learn Certificates'] },
    ],
  },
  skills: {
    title: 'Skills',
    eyebrow: 'Tools & strengths',
    intro: 'A growing toolkit for software, artificial intelligence, robotics, mathematics, and collaborative engineering.',
    sections: [
      { title: 'Programming', items: ['Python', 'Java', 'C', 'C++', 'C#', 'Android Studio', 'Dart'] },
      { title: 'AI & robotics', items: ['Machine Learning', 'RDKit', 'FRC Software (Java WPILib)', 'Command-Based Programming', 'Computer Vision', 'Limelight', 'PhotonVision'] },
      { title: 'Mathematics & teamwork', items: ['Calculus', 'Problem Solving', 'Mathematical Proof', 'Leadership', 'Teamwork', 'Communication', 'Project Management'] },
    ],
  },
  frc: {
    title: 'FIRST Robotics Competition',
    eyebrow: 'Robotics',
    intro: 'FIRST Robotics Competition has been one of the most influential experiences in my academic and personal development. It has strengthened my technical skills, leadership abilities, and appreciation for collaborative engineering.',
    sections: [{ title: 'What I focus on', items: ['Software architecture and robot programming', 'Autonomous systems and computer vision', 'Technical leadership and mentoring', 'Engineering collaboration under competition deadlines', 'Building sustainable robotics teams'] }],
  },
  music: {
    title: 'Music',
    eyebrow: 'Creative practice',
    intro: 'Music has been an important part of my life for more than 7 years. I play electric guitar and continue developing my musical skills through disciplined practice, performance, and curiosity.',
    sections: [
      { title: 'Music in practice', text: 'My connection with the guitar began in second grade, when my mathematics teacher wrote songs about the topics we were learning and composed them on guitar. Seeing new ideas turn into melodies made the instrument feel both creative and approachable.', items: ['Electric Guitar', 'Trinity College London Grade 8', 'Rockschool Electric Guitar Grade 2'], images: [{ src: PromoVideoThumbnail2, alt: 'A moment reflecting the creative side of the portfolio' }, { src: PromoVideoThumbnail3, alt: 'A calm visual detail connected to personal interests' }] },
    ],
  },
  'science-technology': {
    title: 'Science & technology',
    eyebrow: 'Fields of interest',
    intro: 'A space for my scientific interests, engineering work, artificial intelligence projects, robotics, and research.',
    sections: [{ title: 'Ideas in progress', items: ['Artificial Intelligence', 'Robotics Software', 'Computational Drug Discovery', 'Computer Vision', 'Mathematical Modeling'] }],
  },
  'current-focus': {
    title: 'Current focus',
    eyebrow: 'Now',
    intro: 'At the moment, I am strengthening my mathematical foundation, expanding my software engineering skills, and conducting research that connects artificial intelligence with real-world applications.',
    sections: [{ title: 'Right now', items: ['Preparing for AP Calculus BC, Macroeconomics, and Microeconomics', 'Building AI-driven software projects', 'Leading FRC team software development', 'Studying computational drug discovery', 'Developing research and engineering projects'] }],
  },
  extracurricular: {
    title: 'Beyond the classroom',
    eyebrow: 'Personal interests',
    intro: 'Learning also happens away from a screen, a classroom, or a competition field.',
    sections: [{ title: 'Activities', items: ['Electric Guitar — Trinity College London Grade 8 (2025)', 'Electric Guitar — Rockschool Grade 2 (2023)', 'Reading: mathematics, writing, and adventure'] }],
  },
  gallery: {
    title: 'Gallery',
    eyebrow: 'Visual record',
    intro: 'A visual record of the projects, teams, and interests behind this portfolio.',
    sections: [
      { title: 'Recent moments', text: 'A few selected photos from robotics, research, competitions, and everyday life that reflect the story behind the work.', items: ['Team moments', 'Competition photos', 'Research and lab snapshots', 'Personal reflections'], images: [{ src: GroupShot, alt: 'A warm portrait of the portfolio owner with peers and projects' }, { src: PromoVideoThumbnail, alt: 'A visual detail tied to creative projects and storytelling' }] },
      { title: 'What you will see', text: 'This gallery is growing with more project images, workshop memories, and creative highlights from the journey.', items: ['Engineering and robotics', 'Science and research', 'Music and personal interests', 'Life beyond the screen'], images: [{ src: Telescope, alt: 'A subtle image that reflects curiosity and exploration' }] },
    ],
  },
  contact: {
    title: 'Get in touch',
    eyebrow: 'Contact',
    intro: 'I am always happy to connect around projects, research opportunities, robotics, mathematics, and technology.',
    sections: [
      { title: 'Ways to reach me', items: ['Email: hasanataarslan@outlook.com', 'GitHub: github.com/hatarslnn', 'LinkedIn: linkedin.com/in/hasan-ata-arslan-53637a327', 'Instagram: instagram.com/h_ata.rsln'] },
      { title: 'What I enjoy discussing', items: ['Research collaborations', 'Robotics and software projects', 'Mathematics and computer science', 'Creative and technical ideas'] },
    ],
  },
};
