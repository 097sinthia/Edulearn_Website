import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Course from './models/Course';

dotenv.config();

const sampleCourses = [
    {
        title: "Complete Web Development Bootcamp",
        description: "Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB to become a full-stack developer. This comprehensive course covers everything from basic HTML to advanced React patterns and backend development with Node.js.",
        instructor: "John Smith",
        price: 99,
        duration: "40 hours",
        level: "Beginner",
        category: "Full Stack",
        imageUrl: "/images/web-dev.jpg",
        curriculum: [
            "HTML5 Fundamentals and Semantic Elements",
            "CSS3, Flexbox, and Grid Layout",
            "JavaScript ES6+ and Modern Syntax",
            "React.js Components and Hooks",
            "Node.js and Express.js Backend",
            "MongoDB Database Integration",
            "Authentication and Security",
            "Deployment and Hosting"
        ],
        requirements: [
            "Basic computer skills",
            "No programming experience required",
            "Willingness to learn and practice",
            "Internet connection for online learning"
        ]
    },
    {
        title: "React.js Masterclass",
        description: "Master React.js with hooks, context, and advanced patterns for building modern web applications. Learn state management, routing, and testing in this comprehensive React course.",
        instructor: "Sarah Johnson",
        price: 79,
        duration: "25 hours",
        level: "Intermediate",
        category: "Frontend",
        imageUrl: "/images/react.jpg",
        curriculum: [
            "React Components and JSX Syntax",
            "State and Props Management",
            "React Hooks (useState, useEffect, useContext)",
            "Context API for State Management",
            "React Router for Navigation",
            "State Management with Redux",
            "Testing React Applications",
            "Performance Optimization"
        ],
        requirements: [
            "Basic JavaScript knowledge",
            "HTML/CSS fundamentals",
            "ES6+ features understanding",
            "Basic understanding of npm"
        ]
    },
    {
        title: "Node.js Backend Development",
        description: "Build scalable backend applications with Node.js, Express, and modern JavaScript. Learn API design, database integration, and deployment strategies.",
        instructor: "Mike Chen",
        price: 89,
        duration: "30 hours",
        level: "Intermediate",
        category: "Backend",
        imageUrl: "/images/nodejs.jpg",
        curriculum: [
            "Node.js Fundamentals and Event Loop",
            "Express.js Framework Setup",
            "RESTful API Design Principles",
            "Database Integration (MongoDB, MySQL)",
            "Authentication & Security Best Practices",
            "Testing and Debugging Techniques",
            "Deployment Strategies and DevOps",
            "Performance Monitoring and Optimization"
        ],
        requirements: [
            "JavaScript proficiency",
            "Basic understanding of HTTP protocols",
            "Command line familiarity",
            "Basic knowledge of databases"
        ]
    },
    {
        title: "Mobile App Development with React Native",
        description: "Create cross-platform mobile applications using React Native and modern development tools. Build iOS and Android apps with a single codebase.",
        instructor: "Emily Davis",
        price: 119,
        duration: "35 hours",
        level: "Advanced",
        category: "Mobile",
        imageUrl: "/images/react-native.jpg",
        curriculum: [
            "React Native Setup and Environment",
            "Navigation and Routing Systems",
            "State Management with Redux",
            "Native Modules and APIs",
            "Platform-specific Code Implementation",
            "Testing and Debugging Mobile Apps",
            "App Store Deployment Process",
            "Performance Optimization for Mobile"
        ],
        requirements: [
            "React.js experience",
            "JavaScript ES6+ proficiency",
            "Basic mobile development concepts",
            "Understanding of mobile UI/UX principles"
        ]
    },
    {
        title: "JavaScript Fundamentals",
        description: "Master the fundamentals of JavaScript programming. Learn variables, functions, objects, arrays, and modern ES6+ features.",
        instructor: "David Wilson",
        price: 49,
        duration: "20 hours",
        level: "Beginner",
        category: "Frontend",
        imageUrl: "/images/javascript.jpg",
        curriculum: [
            "Variables and Data Types",
            "Functions and Scope",
            "Objects and Arrays",
            "DOM Manipulation",
            "Event Handling",
            "ES6+ Features (Arrow Functions, Destructuring)",
            "Async JavaScript (Promises, Async/Await)",
            "Error Handling and Debugging"
        ],
        requirements: [
            "Basic computer skills",
            "No programming experience required",
            "Text editor (VS Code recommended)",
            "Web browser for testing"
        ]
    },
    {
        title: "Python Web Development with Django",
        description: "Build web applications using Python and Django framework. Learn MVC architecture, database models, and deployment.",
        instructor: "Lisa Anderson",
        price: 95,
        duration: "32 hours",
        level: "Intermediate",
        category: "Backend",
        imageUrl: "/images/django.jpg",
        curriculum: [
            "Python Fundamentals Review",
            "Django Framework Setup",
            "Models and Database Design",
            "Views and URL Routing",
            "Templates and Static Files",
            "Forms and User Input",
            "Authentication and Authorization",
            "Deployment and Production Setup"
        ],
        requirements: [
            "Basic Python knowledge",
            "Understanding of web development concepts",
            "Database fundamentals",
            "Command line experience"
        ]
    }
];

async function seedDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/edu-courses');
        console.log('Connected to MongoDB');

        // Clear existing courses
        await Course.deleteMany({});
        console.log('Cleared existing courses');

        // Insert sample courses
        await Course.insertMany(sampleCourses);
        console.log('Sample courses inserted successfully');

        console.log('Database seeding completed!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

// Run seeding if this file is executed directly
if (require.main === module) {
    seedDatabase();
}

export default seedDatabase;
