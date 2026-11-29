export type RoadmapCategory = {
  slug: string;
  title: string;
  description: string;
  hours: number;
  difficulty: string;
  topics: string[];
  storageKeys: string[];
  total: number;
};

export const ROADMAP_CATEGORIES: RoadmapCategory[] = [
  {
    slug: 'foundation',
    title: 'Computer Science Foundation',
    description:
      'Operating Systems, Computer Networks, and Database Management Systems. Critical core knowledge for every engineer.',
    hours: 255,
    difficulty: 'Medium-Hard',
    topics: ['Operating Systems', 'Computer Networks', 'DBMS'],
    storageKeys: ['foundation-os-completed', 'foundation-dbms-completed', 'foundation-cn-completed'],
    total: 150,
  },
  {
    slug: 'system-design',
    title: 'System Design & Architecture',
    description: 'Learn to architect highly scalable, reliable distributed systems.',
    hours: 250,
    difficulty: 'Hard',
    topics: ['System Design', 'Distributed Systems'],
    storageKeys: [
      'system-design-hld-completed',
      'system-design-lld-completed',
      'system-design-problems-completed',
    ],
    total: 540,
  },
  {
    slug: 'backend',
    title: 'Backend Development',
    description:
      'Master enterprise application building using Java and the Spring Boot ecosystem.',
    hours: 220,
    difficulty: 'Medium',
    topics: ['Java Core & JVM', 'Spring Boot & Microservices'],
    storageKeys: ['backend-java-completed', 'backend-springboot-completed'],
    total: 100,
  },
  {
    slug: 'frontend',
    title: 'Frontend Development',
    description: 'Deep dive into modern web user interfaces.',
    hours: 260,
    difficulty: 'Medium-Hard',
    topics: ['React Core', 'Next.js Framework', 'MicroFrontends'],
    storageKeys: [
      'frontend-javascript-completed',
      'frontend-react-completed',
      'frontend-nextjs-completed',
      'frontend-mfe-completed',
      'frontend-machine-coding-completed',
    ],
    total: 273,
  },
  {
    slug: 'devops-cloud',
    title: 'DevOps & Cloud Engineering',
    description: 'Virtualization, container orchestration, and cloud infrastructure deployment.',
    hours: 390,
    difficulty: 'Medium-Hard',
    topics: ['Docker & K8s', 'AWS Cloud Services', 'CI/CD Pipelines'],
    storageKeys: [
      'devops-cloud-docker-completed',
      'devops-cloud-kubernetes-completed',
      'devops-cloud-aws-completed',
      'devops-cloud-devops-completed',
    ],
    total: 200,
  },
  {
    slug: 'aptitude',
    title: 'Aptitude & Logical Reasoning',
    description: 'Master quantitative aptitude, logical reasoning, and data interpretation.',
    hours: 120,
    difficulty: 'Easy-Medium',
    topics: ['Quantitative Aptitude', 'Logical Reasoning', 'Data Interpretation'],
    storageKeys: ['aptitude-completed'],
    total: 50,
  },
  {
    slug: 'databases',
    title: 'Database',
    description:
      'Relational SQL design, 50 LeetCode query problems, and distributed NoSQL storage.',
    hours: 180,
    difficulty: 'Medium-Hard',
    topics: ['SQL Relational (50)', 'NoSQL Non-Relational (50)', 'LeetCode SQL (50)'],
    storageKeys: ['databases-sql-completed', 'databases-nosql-completed', 'completed-databases-leetcode'],
    total: 150,
  },
];
