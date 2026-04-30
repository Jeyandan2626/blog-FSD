require('dotenv').config();

const connectDB = require('../config/db');
const User = require('../models/User');
const Post = require('../models/Post');

const seedUsers = [
  {
    username: 'adminuser',
    email: 'admin@example.com',
    password: 'Password123!',
    bio: 'Writes about product design, web apps, and engineering habits.',
    profilePicture: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400'
  },
  {
    username: 'techwriter',
    email: 'tech@example.com',
    password: 'Password123!',
    bio: 'Frontend engineer sharing practical tips for modern JavaScript.',
    profilePicture: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400'
  },
  {
    username: 'studentdev',
    email: 'student@example.com',
    password: 'Password123!',
    bio: 'Student developer documenting projects and learning notes.',
    profilePicture: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400'
  }
];

const seedPosts = [
  {
    title: 'Building Better Habits as a Developer',
    content: 'Good engineering habits save time later. Start small, keep commits focused, write down assumptions, and review your work before merging. This post covers a simple workflow that helps teams move faster without sacrificing quality.',
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200',
    tags: ['productivity', 'development', 'workflow'],
    category: 'Education'
  },
  {
    title: 'A Practical Guide to Responsive UI Design',
    content: 'Responsive design is not just about shrinking layouts. It is about choosing priorities, spacing, and typography that adapt to the screen. In this article we explore mobile-first thinking, flexible containers, and simple patterns that work across devices.',
    coverImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200',
    tags: ['ui', 'css', 'frontend'],
    category: 'Technology'
  },
  {
    title: 'How I Plan a Blog Post From Idea to Publish',
    content: 'Every post begins with a rough idea. I collect examples, define the audience, outline the sections, and then turn the outline into a draft. This lightweight process makes publishing more consistent and less stressful.',
    coverImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200',
    tags: ['writing', 'content', 'blogging'],
    category: 'Lifestyle'
  },
  {
    title: 'Frontend State Management Without the Noise',
    content: 'State management becomes easier when you distinguish server state from UI state. This post shows how to simplify component logic, reduce prop drilling, and keep shared state intentional instead of global by default.',
    coverImage: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=1200',
    tags: ['react', 'state', 'frontend'],
    category: 'Business'
  },
  {
    title: 'Travel Stories That Shape Better Writing',
    content: 'Travel gives a writer fresh structure, stronger observation skills, and better pacing. Even a short weekend trip can produce ideas, examples, and sharper descriptions that make content feel more human and grounded.',
    coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200',
    tags: ['travel', 'writing', 'inspiration'],
    category: 'Travel'
  },
  {
    title: 'Quick Healthy Meals for Busy Students',
    content: 'Busy schedules do not have to mean unhealthy food. A few repeatable meals with simple ingredients can save money and time while keeping energy levels stable during long study or work sessions.',
    coverImage: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200',
    tags: ['food', 'health', 'lifestyle'],
    category: 'Health'
  },
  {
    title: 'Designing a Landing Page That Converts',
    content: 'A landing page works best when every section has a clear purpose. Strong headlines, visible actions, social proof, and a fast layout can improve focus and reduce friction for first-time visitors.',
    coverImage: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=1200',
    tags: ['design', 'conversion', 'ui'],
    category: 'Technology'
  },
  {
    title: 'Why Small Personal Projects Matter',
    content: 'Small projects are one of the best ways to learn. They build confidence, expose gaps in understanding, and create a place to experiment without the pressure of a large production system.',
    coverImage: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1200',
    tags: ['projects', 'learning', 'career'],
    category: 'Education'
  }
];

const runSeed = async () => {
  await connectDB();

  await Promise.all([
    User.deleteMany({}),
    Post.deleteMany({})
  ]);

  const users = [];
  for (const userData of seedUsers) {
    const user = await User.create(userData);
    users.push(user);
  }

  const [adminUser, techWriter, studentDev] = users;

  const postsToCreate = [
    {
      ...seedPosts[0],
      author: adminUser._id,
      authorName: adminUser.username,
      likes: [techWriter._id, studentDev._id],
      comments: [
        {
          user: techWriter._id,
          username: techWriter.username,
          text: 'This is the kind of workflow every junior developer should learn early.'
        },
        {
          user: studentDev._id,
          username: studentDev.username,
          text: 'Clear and actionable. I can use this for my next project.'
        }
      ]
    },
    {
      ...seedPosts[1],
      author: techWriter._id,
      authorName: techWriter.username,
      likes: [adminUser._id],
      comments: [
        {
          user: adminUser._id,
          username: adminUser.username,
          text: 'Nice breakdown of responsive principles.'
        }
      ]
    },
    {
      ...seedPosts[2],
      author: studentDev._id,
      authorName: studentDev.username,
      likes: [adminUser._id, techWriter._id],
      comments: []
    },
    {
      ...seedPosts[3],
      author: adminUser._id,
      authorName: adminUser.username,
      likes: [],
      comments: [
        {
          user: studentDev._id,
          username: studentDev.username,
          text: 'This makes the difference between state and props much easier to understand.'
        }
      ]
    },
    {
      ...seedPosts[4],
      author: techWriter._id,
      authorName: techWriter.username,
      likes: [adminUser._id],
      comments: [
        {
          user: adminUser._id,
          username: adminUser.username,
          text: 'Great angle for turning travel notes into better writing.'
        }
      ]
    },
    {
      ...seedPosts[5],
      author: studentDev._id,
      authorName: studentDev.username,
      likes: [adminUser._id, techWriter._id],
      comments: [
        {
          user: techWriter._id,
          username: techWriter.username,
          text: 'Simple meals are underrated when you are trying to stay productive.'
        }
      ]
    },
    {
      ...seedPosts[6],
      author: adminUser._id,
      authorName: adminUser.username,
      likes: [],
      comments: []
    },
    {
      ...seedPosts[7],
      author: techWriter._id,
      authorName: techWriter.username,
      likes: [studentDev._id],
      comments: [
        {
          user: studentDev._id,
          username: studentDev.username,
          text: 'This is exactly what I needed to stay motivated on small side projects.'
        }
      ]
    }
  ];

  for (const postData of postsToCreate) {
    await Post.create(postData);
  }

  console.log(`Seeded ${users.length} users and ${postsToCreate.length} posts.`);
  process.exit(0);
};

runSeed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});