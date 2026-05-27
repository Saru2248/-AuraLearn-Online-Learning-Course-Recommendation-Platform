const mongoose = require('mongoose');
const Course = require('./models/Course');
const User = require('./models/User');
const Enrollment = require('./models/Enrollment');
const Progress = require('./models/Progress');
require('dotenv').config();

const courses = [
  {
    title: 'Modern Web Development with React',
    description: 'Learn HTML, CSS, JavaScript, and build highly interactive, modern single-page applications using React.js. Explore component architecture, state management, and API integrations.',
    instructor: 'Dr. Angela Yu',
    category: 'Web Development',
    tags: ['javascript', 'react', 'css', 'html', 'frontend'],
    level: 'Beginner',
    duration: '12 Hours',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
    lessons: [
      { title: 'Introduction to HTML & CSS', duration: '20 mins' },
      { title: 'JavaScript Essentials', duration: '45 mins' },
      { title: 'Understandin
        g React Components', duration: '30 mins' },
      { title: 'React Hooks and State Management', duration: '50 mins' },
      { title: 'Integrating External REST APIs', duration: '40 mins' },
      { title: 'Deploying React Apps to Vercel', duration: '25 mins' }
    ]
  },
  {
    title: 'Advanced Node.js and Express REST APIs',
    description: 'Master backend development using Node.js, Express, and MongoDB. Learn about middleware design, JWT auth, database modeling, and building scalable API endpoints.',
    instructor: 'Brad Traversy',
    category: 'Web Development',
    tags: ['node.js', 'express', 'mongodb', 'javascript', 'backend'],
    level: 'Intermediate',
    duration: '15 Hours',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    lessons: [
      { title: 'Node.js Event Loop & Core Modules', duration: '30 mins' },
      { title: 'Setting Up Express Server & Routes', duration: '35 mins' },
      { title: 'Connecting to MongoDB with Mongoose', duration: '40 mins' },
      { title: 'JWT Authentication and Middleware', duration: '55 mins' },
      { title: 'Error Handling and Input Validation', duration: '45 mins' },
      { title: 'API Documentation & Testing with Postman', duration: '30 mins' }
    ]
  },
  {
    title: 'Introduction to Machine Learning & Python',
    description: 'A comprehensive starter course on machine learning. Dive into regression, classification, clustering, and decision trees using Python, NumPy, Pandas, and Scikit-Learn.',
    instructor: 'Andrew Ng',
    category: 'AI & Machine Learning',
    tags: ['python', 'machine learning', 'data science', 'ai', 'scikit-learn'],
    level: 'Beginner',
    duration: '18 Hours',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&w=800&q=80',
    lessons: [
      { title: 'Python Programming Basics', duration: '40 mins' },
      { title: 'Data Preprocessing with Pandas', duration: '50 mins' },
      { title: 'Linear and Logistic Regression Models', duration: '60 mins' },
      { title: 'Supervised Learning Algorithms', duration: '55 mins' },
      { title: 'Evaluating Model Performance', duration: '35 mins' }
    ]
  },
  {
    title: 'Deep Learning & Neural Networks with PyTorch',
    description: 'Understand the mathematical foundations of neural networks and learn how to build Deep Learning architectures like CNNs, RNNs, and Transformers using PyTorch.',
    instructor: 'Yann LeCun',
    category: 'AI & Machine Learning',
    tags: ['pytorch', 'deep learning', 'neural networks', 'ai', 'python'],
    level: 'Advanced',
    duration: '22 Hours',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
    lessons: [
      { title: 'Introduction to Tensors and PyTorch', duration: '45 mins' },
      { title: 'Building your First Multi-Layer Perceptron', duration: '60 mins' },
      { title: 'Convolutional Neural Networks for Computer Vision', duration: '75 mins' },
      { title: 'Recurrent Neural Networks for Sequence Data', duration: '65 mins' },
      { title: 'Intro to Transformer Architectures', duration: '80 mins' }
    ]
  },
  {
    title: 'Data Science & Analysis Bootcamp',
    description: 'Become a Data Analyst. Learn to query databases with SQL, perform statistics, create data visualizations with Matplotlib & Seaborn, and clean dataset anomalies.',
    instructor: 'Jose Portilla',
    category: 'Data Science',
    tags: ['sql', 'pandas', 'data analysis', 'visualization', 'python'],
    level: 'Beginner',
    duration: '20 Hours',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    lessons: [
      { title: 'Introduction to Data Science & SQL Querying', duration: '50 mins' },
      { title: 'Advanced SQL Joins and Aggregations', duration: '60 mins' },
      { title: 'Data Cleaning and Manipulation in Pandas', duration: '55 mins' },
      { title: 'Statistical Analysis Concepts', duration: '40 mins' },
      { title: 'Data Visualization Techniques', duration: '45 mins' }
    ]
  },
  {
    title: 'Cybersecurity Fundamentals & Network Security',
    description: 'Learn the principles of securing modern computer networks and information systems. Dive into encryption, access controls, firewalls, and security policies.',
    instructor: 'Kevin Mitnick',
    category: 'Cybersecurity',
    tags: ['security', 'networking', 'firewalls', 'encryption', 'cybersecurity'],
    level: 'Beginner',
    duration: '10 Hours',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    lessons: [
      { title: 'Threat Landscape and Common Vulnerabilities', duration: '35 mins' },
      { title: 'Cryptography and Public Key Infrastructures', duration: '45 mins' },
      { title: 'Configuring Firewalls & Network Policies', duration: '40 mins' },
      { title: 'Security Incident and Event Monitoring (SIEM)', duration: '50 mins' }
    ]
  },
  {
    title: 'Ethical Hacking and Penetration Testing',
    description: 'Gain practical experience finding security bugs and weaknesses. Explore reconnaissance, vulnerability scanning, system exploitation, and report writing.',
    instructor: 'Heath Adams',
    category: 'Cybersecurity',
    tags: ['hacking', 'security', 'linux', 'penetration testing', 'cybersecurity'],
    level: 'Intermediate',
    duration: '16 Hours',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    lessons: [
      { title: 'Reconnaissance and Information Gathering', duration: '40 mins' },
      { title: 'Vulnerability Scanning with Nmap & Nessus', duration: '45 mins' },
      { title: 'Exploiting Web Application Vulnerabilities', duration: '60 mins' },
      { title: 'System Exploitation and Privilege Escalation', duration: '55 mins' },
      { title: 'Writing Professional Penetration Test Reports', duration: '30 mins' }
    ]
  },
  {
    title: 'AWS Cloud Architecture and Operations',
    description: 'Learn to design resilient, secure, and highly available architectures on Amazon Web Services. Covers VPCs, EC2, S3, RDS, Lambda, and IAM.',
    instructor: 'Stephane Maarek',
    category: 'Cloud Computing',
    tags: ['aws', 'cloud', 'docker', 'devops', 'serverless'],
    level: 'Intermediate',
    duration: '14 Hours',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    lessons: [
      { title: 'Cloud Computing Paradigms & AWS Overview', duration: '30 mins' },
      { title: 'Designing Safe Virtual Private Clouds (VPC)', duration: '50 mins' },
      { title: 'Elastic Compute Cloud (EC2) & Auto-Scaling', duration: '45 mins' },
      { title: 'AWS Storage Options (S3, EBS, EFS)', duration: '40 mins' },
      { title: 'Docker Containers and Serverless with AWS Lambda', duration: '50 mins' }
    ]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/edtech-platform');
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await Course.deleteMany({});
    console.log('Cleared existing courses.');

    // Note: User registrations, enrollments, and progress are left intact to avoid disrupting simulation.
    // If you want a complete reset, uncomment the lines below:
    // await User.deleteMany({});
    // await Enrollment.deleteMany({});
    // await Progress.deleteMany({});
    // console.log('Cleared users, enrollments, and progress tables.');

    // Seed courses
    const createdCourses = await Course.insertMany(courses);
    console.log(`Seeded ${createdCourses.length} courses successfully!`);

    mongoose.connection.close();
    console.log('Database connection closed.');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
