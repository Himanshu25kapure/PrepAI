import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

// Load env vars
dotenv.config();

import User from '../models/User.js';
import Company from '../models/Company.js';
import Topic from '../models/Topic.js';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected for seeding...');
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

// Sample Companies Data
const companies = [
    {
        name: 'TCS',
        type: 'service',
        requiredSkills: ['Java', 'SQL', 'Data Structures', 'Problem Solving', 'Communication'],
        dsaWeightage: 40,
        rounds: [
            { name: 'Aptitude Test', type: 'coding', description: 'Online aptitude and coding assessment', duration: 90 },
            { name: 'Technical Interview', type: 'technical', description: 'Core CS concepts and project discussion', duration: 45 },
            { name: 'HR Interview', type: 'hr', description: 'Behavioral and situational questions', duration: 30 }
        ],
        difficulty: 'easy',
        avgPackage: '4-7 LPA',
        description: 'Tata Consultancy Services is a leading IT services company'
    },
    {
        name: 'Infosys',
        type: 'service',
        requiredSkills: ['Java', 'Python', 'SQL', 'OOP', 'Problem Solving'],
        dsaWeightage: 45,
        rounds: [
            { name: 'Online Assessment', type: 'coding', description: 'Coding and aptitude test', duration: 120 },
            { name: 'Technical Interview', type: 'technical', description: 'Technical knowledge assessment', duration: 45 },
            { name: 'HR Interview', type: 'hr', description: 'Cultural fit and communication', duration: 30 }
        ],
        difficulty: 'easy',
        avgPackage: '4-8 LPA',
        description: 'Infosys is a global leader in next-generation digital services'
    },
    {
        name: 'Wipro',
        type: 'service',
        requiredSkills: ['Java', 'C++', 'SQL', 'Web Development', 'Communication'],
        dsaWeightage: 40,
        rounds: [
            { name: 'Online Test', type: 'coding', description: 'Aptitude, verbal, and coding', duration: 100 },
            { name: 'Technical Interview', type: 'technical', description: 'Technical discussion', duration: 40 },
            { name: 'HR Interview', type: 'hr', description: 'HR assessment', duration: 25 }
        ],
        difficulty: 'easy',
        avgPackage: '3.5-6 LPA',
        description: 'Wipro Limited is a leading global information technology company'
    },
    {
        name: 'Amazon',
        type: 'product',
        requiredSkills: ['Data Structures', 'Algorithms', 'System Design', 'Java/Python', 'Leadership Principles'],
        dsaWeightage: 80,
        rounds: [
            { name: 'Online Assessment', type: 'coding', description: '2 coding problems + Work Style Assessment', duration: 120 },
            { name: 'Phone Screen', type: 'dsa', description: 'DSA problem solving', duration: 60 },
            { name: 'Onsite Loop 1', type: 'dsa', description: 'DSA + Leadership Principles', duration: 60 },
            { name: 'Onsite Loop 2', type: 'dsa', description: 'DSA + Leadership Principles', duration: 60 },
            { name: 'Onsite Loop 3', type: 'system-design', description: 'System Design (for senior roles)', duration: 60 },
            { name: 'Bar Raiser', type: 'hr', description: 'Leadership Principles deep dive', duration: 60 }
        ],
        difficulty: 'hard',
        avgPackage: '25-45 LPA',
        description: 'Amazon is a global technology and e-commerce leader'
    },
    {
        name: 'Google',
        type: 'product',
        requiredSkills: ['Data Structures', 'Algorithms', 'System Design', 'Problem Solving', 'Googleyness'],
        dsaWeightage: 90,
        rounds: [
            { name: 'Phone Screen 1', type: 'dsa', description: 'Algorithmic problem solving', duration: 45 },
            { name: 'Phone Screen 2', type: 'dsa', description: 'Data structures and algorithms', duration: 45 },
            { name: 'Onsite Coding 1', type: 'dsa', description: 'Whiteboard coding', duration: 45 },
            { name: 'Onsite Coding 2', type: 'dsa', description: 'Whiteboard coding', duration: 45 },
            { name: 'System Design', type: 'system-design', description: 'Large scale system design', duration: 45 },
            { name: 'Googleyness & Leadership', type: 'hr', description: 'Cultural fit assessment', duration: 45 }
        ],
        difficulty: 'hard',
        avgPackage: '30-60 LPA',
        description: 'Google is a global technology leader in search and cloud'
    },
    {
        name: 'Microsoft',
        type: 'product',
        requiredSkills: ['Data Structures', 'Algorithms', 'System Design', 'C++/C#/Java', 'Problem Solving'],
        dsaWeightage: 85,
        rounds: [
            { name: 'Online Assessment', type: 'coding', description: 'Coding assessment on Codility', duration: 90 },
            { name: 'Technical Round 1', type: 'dsa', description: 'DSA and problem solving', duration: 60 },
            { name: 'Technical Round 2', type: 'dsa', description: 'Advanced DSA', duration: 60 },
            { name: 'Design Round', type: 'system-design', description: 'System design discussion', duration: 60 },
            { name: 'AA Round', type: 'hr', description: 'As Appropriate - culture fit', duration: 45 }
        ],
        difficulty: 'hard',
        avgPackage: '25-50 LPA',
        description: 'Microsoft is a global leader in software and cloud services'
    },
    {
        name: 'Flipkart',
        type: 'product',
        requiredSkills: ['Data Structures', 'Algorithms', 'System Design', 'Java', 'Problem Solving'],
        dsaWeightage: 80,
        rounds: [
            { name: 'Online Coding', type: 'coding', description: 'HackerRank coding test', duration: 90 },
            { name: 'Machine Coding', type: 'coding', description: 'Build a small application', duration: 120 },
            { name: 'Problem Solving 1', type: 'dsa', description: 'DSA interview', duration: 60 },
            { name: 'Problem Solving 2', type: 'dsa', description: 'Advanced DSA', duration: 60 },
            { name: 'System Design', type: 'system-design', description: 'Scalable systems', duration: 60 },
            { name: 'Hiring Manager', type: 'hr', description: 'Fitment round', duration: 45 }
        ],
        difficulty: 'hard',
        avgPackage: '20-40 LPA',
        description: 'Flipkart is India\'s leading e-commerce marketplace'
    },
    {
        name: 'Accenture',
        type: 'service',
        requiredSkills: ['Programming', 'Problem Solving', 'SQL', 'Communication', 'Analytical Skills'],
        dsaWeightage: 35,
        rounds: [
            { name: 'Cognitive Assessment', type: 'coding', description: 'Aptitude and cognitive test', duration: 90 },
            { name: 'Coding Assessment', type: 'coding', description: 'Basic coding problems', duration: 45 },
            { name: 'Communication Test', type: 'hr', description: 'English proficiency', duration: 20 },
            { name: 'Technical Interview', type: 'technical', description: 'Technical discussion', duration: 30 },
            { name: 'HR Interview', type: 'hr', description: 'HR assessment', duration: 20 }
        ],
        difficulty: 'easy',
        avgPackage: '4.5-8 LPA',
        description: 'Accenture is a global professional services company'
    }
];

// Sample Topics Data
const topics = [
    // DSA Topics
    { name: 'Arrays', category: 'dsa', subcategory: 'Data Structures', difficulty: 'easy', estimatedHours: 10, order: 1, description: 'Understanding arrays, traversal, searching, and manipulation' },
    { name: 'Strings', category: 'dsa', subcategory: 'Data Structures', difficulty: 'easy', estimatedHours: 8, order: 2, description: 'String manipulation, pattern matching, and algorithms' },
    { name: 'Linked Lists', category: 'dsa', subcategory: 'Data Structures', difficulty: 'medium', estimatedHours: 12, order: 3, description: 'Singly, doubly, and circular linked lists' },
    { name: 'Stacks', category: 'dsa', subcategory: 'Data Structures', difficulty: 'easy', estimatedHours: 6, order: 4, description: 'Stack operations, applications, and problems' },
    { name: 'Queues', category: 'dsa', subcategory: 'Data Structures', difficulty: 'easy', estimatedHours: 6, order: 5, description: 'Queue types, priority queues, and deques' },
    { name: 'Hashing', category: 'dsa', subcategory: 'Data Structures', difficulty: 'medium', estimatedHours: 8, order: 6, description: 'Hash tables, collision handling, and applications' },
    { name: 'Trees', category: 'dsa', subcategory: 'Data Structures', difficulty: 'medium', estimatedHours: 15, order: 7, description: 'Binary trees, BST, traversals, and operations' },
    { name: 'Heaps', category: 'dsa', subcategory: 'Data Structures', difficulty: 'medium', estimatedHours: 8, order: 8, description: 'Min/Max heaps, heap operations, and applications' },
    { name: 'Graphs', category: 'dsa', subcategory: 'Data Structures', difficulty: 'hard', estimatedHours: 20, order: 9, description: 'Graph representations, BFS, DFS, and algorithms' },
    { name: 'Tries', category: 'dsa', subcategory: 'Data Structures', difficulty: 'medium', estimatedHours: 6, order: 10, description: 'Trie data structure and string operations' },
    { name: 'Sorting Algorithms', category: 'dsa', subcategory: 'Algorithms', difficulty: 'medium', estimatedHours: 10, order: 11, description: 'Various sorting techniques and their analysis' },
    { name: 'Searching Algorithms', category: 'dsa', subcategory: 'Algorithms', difficulty: 'easy', estimatedHours: 6, order: 12, description: 'Linear search, binary search, and variants' },
    { name: 'Recursion', category: 'dsa', subcategory: 'Algorithms', difficulty: 'medium', estimatedHours: 12, order: 13, description: 'Recursive thinking and problem solving' },
    { name: 'Backtracking', category: 'dsa', subcategory: 'Algorithms', difficulty: 'hard', estimatedHours: 15, order: 14, description: 'Backtracking algorithms and problems' },
    { name: 'Dynamic Programming', category: 'dsa', subcategory: 'Algorithms', difficulty: 'hard', estimatedHours: 25, order: 15, description: 'DP concepts, patterns, and optimization' },
    { name: 'Greedy Algorithms', category: 'dsa', subcategory: 'Algorithms', difficulty: 'medium', estimatedHours: 10, order: 16, description: 'Greedy approach and problem solving' },
    { name: 'Divide and Conquer', category: 'dsa', subcategory: 'Algorithms', difficulty: 'medium', estimatedHours: 8, order: 17, description: 'D&C paradigm and applications' },
    { name: 'Bit Manipulation', category: 'dsa', subcategory: 'Algorithms', difficulty: 'medium', estimatedHours: 6, order: 18, description: 'Bitwise operations and tricks' },
    { name: 'Two Pointers', category: 'dsa', subcategory: 'Techniques', difficulty: 'easy', estimatedHours: 5, order: 19, description: 'Two pointer technique for arrays' },
    { name: 'Sliding Window', category: 'dsa', subcategory: 'Techniques', difficulty: 'medium', estimatedHours: 6, order: 20, description: 'Sliding window pattern' },

    // Core CS Topics
    { name: 'Operating Systems', category: 'core', difficulty: 'medium', estimatedHours: 15, order: 1, description: 'Processes, threads, memory management, scheduling' },
    { name: 'Database Management', category: 'core', difficulty: 'medium', estimatedHours: 12, order: 2, description: 'SQL, normalization, indexing, transactions' },
    { name: 'Computer Networks', category: 'core', difficulty: 'medium', estimatedHours: 12, order: 3, description: 'OSI model, protocols, networking concepts' },
    { name: 'Object-Oriented Programming', category: 'core', difficulty: 'easy', estimatedHours: 10, order: 4, description: 'OOP principles, design patterns' },
    { name: 'System Design Basics', category: 'core', difficulty: 'hard', estimatedHours: 20, order: 5, description: 'Scalability, load balancing, caching' },

    // Behavioral Topics
    { name: 'Tell Me About Yourself', category: 'behavioral', difficulty: 'easy', estimatedHours: 2, order: 1, description: 'Crafting your professional story' },
    { name: 'Strengths and Weaknesses', category: 'behavioral', difficulty: 'easy', estimatedHours: 2, order: 2, description: 'Self-awareness and improvement' },
    { name: 'Leadership Examples', category: 'behavioral', difficulty: 'medium', estimatedHours: 3, order: 3, description: 'Demonstrating leadership skills' },
    { name: 'Conflict Resolution', category: 'behavioral', difficulty: 'medium', estimatedHours: 3, order: 4, description: 'Handling disagreements professionally' },
    { name: 'Teamwork Stories', category: 'behavioral', difficulty: 'easy', estimatedHours: 2, order: 5, description: 'Collaboration and team dynamics' },
    { name: 'Problem-Solving Examples', category: 'behavioral', difficulty: 'medium', estimatedHours: 3, order: 6, description: 'Demonstrating analytical skills' },
    { name: 'Why This Company', category: 'behavioral', difficulty: 'easy', estimatedHours: 2, order: 7, description: 'Research and motivation' },
    { name: 'Career Goals', category: 'behavioral', difficulty: 'easy', estimatedHours: 2, order: 8, description: 'Short and long-term aspirations' }
];

// Seed function
const seedDatabase = async () => {
    try {
        await connectDB();

        // Clear existing data
        console.log('Clearing existing data...');
        await User.deleteMany({});
        await Company.deleteMany({});
        await Topic.deleteMany({});

        // Create admin user
        console.log('Creating admin user...');
        const adminPassword = await bcrypt.hash('admin123', 10);
        await User.create({
            name: 'Admin User',
            email: 'admin@prepai.com',
            password: adminPassword,
            role: 'admin'
        });

        // Create sample student
        console.log('Creating sample student...');
        const studentPassword = await bcrypt.hash('student123', 10);
        await User.create({
            name: 'John Doe',
            email: 'student@prepai.com',
            password: studentPassword,
            role: 'student'
        });

        // Insert companies
        console.log('Inserting companies...');
        await Company.insertMany(companies);

        // Insert topics
        console.log('Inserting topics...');
        await Topic.insertMany(topics);

        console.log('\\n✅ Database seeded successfully!');
        console.log('\\n📊 Seed Results:');
        console.log(`   - Users: 2 (1 admin, 1 student)`);
        console.log(`   - Companies: ${companies.length}`);
        console.log(`   - Topics: ${topics.length}`);
        console.log('\\n🔐 Test Credentials:');
        console.log('   Admin: admin@prepai.com / admin123');
        console.log('   Student: student@prepai.com / student123');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
