export interface Course {
  id: string;
  title: string;
  provider: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  url: string;
  image: string;
  description: string;
}

export const courses: Course[] = [
  {
    id: '1',
    title: 'CS50: Introduction to Computer Science',
    provider: 'Harvard University',
    category: 'Computer Science',
    level: 'Beginner',
    duration: '12 weeks',
    url: 'https://pll.harvard.edu/course/cs50-introduction-computer-science',
    image: 'https://picsum.photos/seed/cs50/600/400',
    description: 'An introduction to the intellectual enterprises of computer science and the art of programming.'
  },
  {
    id: '2',
    title: 'Machine Learning',
    provider: 'Stanford University',
    category: 'Data Science',
    level: 'Intermediate',
    duration: '11 weeks',
    url: 'https://www.coursera.org/learn/machine-learning',
    image: 'https://picsum.photos/seed/ml/600/400',
    description: 'This course provides a broad introduction to machine learning, datamining, and statistical pattern recognition.'
  },
  {
    id: '3',
    title: 'The Science of Well-Being',
    provider: 'Yale University',
    category: 'Personal Development',
    level: 'Beginner',
    duration: '10 weeks',
    url: 'https://www.coursera.org/learn/the-science-of-well-being',
    image: 'https://picsum.photos/seed/wellbeing/600/400',
    description: 'In this course you will engage in a series of challenges designed to increase your own happiness and build more productive habits.'
  },
  {
    id: '4',
    title: 'Introduction to Philosophy',
    provider: 'University of Edinburgh',
    category: 'Humanities',
    level: 'Beginner',
    duration: '5 weeks',
    url: 'https://www.coursera.org/learn/philosophy',
    image: 'https://picsum.photos/seed/philosophy/600/400',
    description: 'This course will introduce you to some of the main areas of research in contemporary philosophy.'
  },
  {
    id: '5',
    title: 'Financial Markets',
    provider: 'Yale University',
    category: 'Business',
    level: 'Beginner',
    duration: '7 weeks',
    url: 'https://www.coursera.org/learn/financial-markets-global',
    image: 'https://picsum.photos/seed/finance/600/400',
    description: 'An overview of the ideas, methods, and institutions that permit human society to manage risks and foster enterprise.'
  },
  {
    id: '6',
    title: 'Elements of AI',
    provider: 'University of Helsinki',
    category: 'Computer Science',
    level: 'Beginner',
    duration: '6 weeks',
    url: 'https://www.elementsofai.com/',
    image: 'https://picsum.photos/seed/ai/600/400',
    description: 'The Elements of AI is a series of free online courses created by MinnaLearn and the University of Helsinki.'
  },
  {
    id: '7',
    title: 'Introduction to Psychology',
    provider: 'Yale University',
    category: 'Social Sciences',
    level: 'Beginner',
    duration: '6 weeks',
    url: 'https://www.coursera.org/learn/introduction-psychology',
    image: 'https://picsum.photos/seed/psych/600/400',
    description: 'What are people most afraid of? What do our dreams mean? Are we natural-born racists? What makes us happy? This course tries to answer these questions and many others.'
  },
  {
    id: '8',
    title: 'Bitcoin and Cryptocurrency Technologies',
    provider: 'Princeton University',
    category: 'Computer Science',
    level: 'Intermediate',
    duration: '11 weeks',
    url: 'https://www.coursera.org/learn/cryptocurrency',
    image: 'https://picsum.photos/seed/crypto/600/400',
    description: 'To really understand what is special about Bitcoin, we need to understand how it works at a technical level.'
  },
  {
    id: '9',
    title: 'Fundamentals of Digital Marketing',
    provider: 'Google',
    category: 'Business',
    level: 'Beginner',
    duration: '40 hours',
    url: 'https://skillshop.exceedlms.com/student/collection/654330-digital-marketing',
    image: 'https://picsum.photos/seed/googlemarketing/600/400',
    description: 'Master the basics of digital marketing with our free course accredited by Interactive Advertising Bureau Europe and The Open University.'
  },
  {
    id: '10',
    title: 'Microsoft Azure Fundamentals',
    provider: 'Microsoft',
    category: 'Cloud Computing',
    level: 'Beginner',
    duration: '10 hours',
    url: 'https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/',
    image: 'https://picsum.photos/seed/azure/600/400',
    description: 'Learn cloud concepts, core Azure services, and Azure management and governance features and tools.'
  },
  {
    id: '11',
    title: 'Google Data Analytics Professional Certificate',
    provider: 'Google',
    category: 'Data Science',
    level: 'Beginner',
    duration: '6 months',
    url: 'https://www.coursera.org/professional-certificates/google-data-analytics',
    image: 'https://picsum.photos/seed/googledata/600/400',
    description: 'Get professional training designed by Google and have the opportunity to connect with top employers.'
  },
  {
    id: '12',
    title: 'Introduction to Python for Beginners',
    provider: 'Microsoft',
    category: 'Computer Science',
    level: 'Beginner',
    duration: '5 hours',
    url: 'https://learn.microsoft.com/en-us/training/paths/beginner-python/',
    image: 'https://picsum.photos/seed/python/600/400',
    description: 'Learn how to write basic Python code, declare variables, and work with console input and output.'
  },
  {
    id: '13',
    title: 'AWS Cloud Practitioner Essentials',
    provider: 'Amazon Web Services',
    category: 'Cloud Computing',
    level: 'Beginner',
    duration: '6 hours',
    url: 'https://explore.skillbuilder.aws/learn/course/external/view/elearning/134/aws-cloud-practitioner-essentials',
    image: 'https://picsum.photos/seed/aws/600/400',
    description: 'This course is for individuals who seek an overall understanding of the AWS Cloud, independent of specific technical roles.'
  },
  {
    id: '14',
    title: 'Meta Front-End Developer Professional Certificate',
    provider: 'Meta',
    category: 'Computer Science',
    level: 'Beginner',
    duration: '7 months',
    url: 'https://www.coursera.org/professional-certificates/meta-front-end-developer',
    image: 'https://picsum.photos/seed/meta/600/400',
    description: 'Launch your career as a front-end developer. Build job-ready skills for an in-demand career and earn a credential from Meta.'
  },
  {
    id: '15',
    title: 'Responsive Web Design',
    provider: 'freeCodeCamp',
    category: 'Computer Science',
    level: 'Beginner',
    duration: '300 hours',
    url: 'https://www.freecodecamp.org/learn/responsive-web-design/',
    image: 'https://picsum.photos/seed/fcc/600/400',
    description: 'In this Responsive Web Design Certification, you will learn the languages that developers use to build webpages: HTML and CSS.'
  },
  {
    id: '16',
    title: 'IBM Data Science Professional Certificate',
    provider: 'IBM',
    category: 'Data Science',
    level: 'Beginner',
    duration: '5 months',
    url: 'https://www.coursera.org/professional-certificates/ibm-data-science',
    image: 'https://picsum.photos/seed/ibm/600/400',
    description: 'Kickstart your career in data science & ML. Build data science skills, learn Python & SQL, analyze & visualize data, build machine learning models.'
  }
];
