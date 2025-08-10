import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from '../models/User.js'
import App from '../models/App.js'

dotenv.config()

const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/replicate-hub')
    console.log('Connected to MongoDB')

    // Clear existing data
    await User.deleteMany({})
    await App.deleteMany({})
    console.log('Cleared existing data')

    // Create sample users
    const users = await User.create([
      {
        username: 'johndoe',
        email: 'john@example.com',
        password: 'password123',
        bio: 'AI enthusiast and developer',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        isVerified: true,
        stats: { appsCreated: 2, totalStars: 245 }
      },
      {
        username: 'janesmith',
        email: 'jane@example.com',
        password: 'password123',
        bio: 'Machine learning researcher',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        isVerified: true,
        stats: { appsCreated: 1, totalStars: 189 }
      },
      {
        username: 'devteam',
        email: 'dev@example.com',
        password: 'password123',
        bio: 'Building the future of AI development',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face',
        isVerified: true,
        stats: { appsCreated: 1, totalStars: 312 }
      },
      {
        username: 'audiolabs',
        email: 'audio@example.com',
        password: 'password123',
        bio: 'Audio processing and AI specialists',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        isVerified: true,
        stats: { appsCreated: 1, totalStars: 156 }
      },
      {
        username: 'docai',
        email: 'doc@example.com',
        password: 'password123',
        bio: 'Document intelligence solutions',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        isVerified: true,
        stats: { appsCreated: 1, totalStars: 203 }
      },
      {
        username: 'artai',
        email: 'art@example.com',
        password: 'password123',
        bio: 'Creative AI and style transfer expert',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
        isVerified: true,
        stats: { appsCreated: 1, totalStars: 278 }
      }
    ])

    console.log('Created sample users')

    // Create sample apps
    const apps = await App.create([
      {
        title: 'AI Image Generator',
        description: 'Generate stunning images from text prompts using DALL-E',
        longDescription: 'A powerful image generation tool that leverages OpenAI\'s DALL-E model to create high-quality images from text descriptions. Perfect for designers, content creators, and anyone looking to bring their ideas to visual life.',
        category: 'Image Generation',
        tags: ['AI', 'Image', 'OpenAI', 'DALL-E', 'Generation'],
        techStack: ['React', 'Python', 'OpenAI'],
        author: users[0]._id,
        connector: 'Replicate',
        connectorConfig: {
          replicateModel: 'stability-ai/stable-diffusion',
          apiEndpoint: 'https://api.replicate.com/v1/predictions'
        },
        repository: {
          url: 'https://github.com/johndoe/ai-image-generator',
          branch: 'main',
          isPrivate: false
        },
        images: [{
          url: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=300&fit=crop',
          caption: 'AI Generated Landscape',
          isPrimary: true
        }],
        demo: {
          url: 'https://ai-image-gen-demo.vercel.app'
        },
        installation: {
          requirements: ['Python 3.8+', 'Node.js 16+', 'OpenAI API Key'],
          steps: [
            'Clone the repository',
            'Install dependencies with npm install',
            'Set up environment variables',
            'Run npm start'
          ],
          dockerSupport: true
        },
        stats: {
          stars: 245,
          forks: 32,
          views: 1250,
          deployments: 89,
          downloads: 156
        },
        status: 'published',
        license: 'MIT',
        version: '1.2.0'
      },
      {
        title: 'Chat Assistant',
        description: 'Intelligent chatbot powered by GPT-4 for customer support',
        longDescription: 'A sophisticated chatbot solution built with GPT-4 that can handle customer inquiries, provide support, and engage in natural conversations. Easily customizable for different business needs.',
        category: 'Chatbots',
        tags: ['AI', 'Chat', 'GPT-4', 'Customer Support', 'NLP'],
        techStack: ['React', 'Node.js', 'OpenAI'],
        author: users[1]._id,
        connector: 'HuggingFace',
        connectorConfig: {
          huggingfaceSpace: 'janesmith/chat-assistant',
          apiEndpoint: 'https://huggingface.co/spaces/janesmith/chat-assistant'
        },
        repository: {
          url: 'https://github.com/janesmith/chat-assistant',
          branch: 'main',
          isPrivate: false
        },
        images: [{
          url: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=400&h=300&fit=crop',
          caption: 'Chat Interface',
          isPrimary: true
        }],
        stats: {
          stars: 189,
          forks: 28,
          views: 890,
          deployments: 67,
          downloads: 123
        },
        status: 'published',
        license: 'MIT',
        version: '2.1.0'
      },
      {
        title: 'Code Reviewer',
        description: 'Automated code review and suggestions using AI',
        longDescription: 'An intelligent code review tool that analyzes your code for bugs, security issues, and best practices. Integrates seamlessly with GitHub and provides actionable feedback.',
        category: 'Developer Tools',
        tags: ['AI', 'Code', 'Review', 'GitHub', 'Development'],
        techStack: ['React', 'Python', 'GitHub API'],
        author: users[2]._id,
        connector: 'Cursor',
        connectorConfig: {
          repositoryUrl: 'https://github.com/devteam/code-reviewer',
          apiEndpoint: 'https://api.cursor.sh/review'
        },
        repository: {
          url: 'https://github.com/devteam/code-reviewer',
          branch: 'main',
          isPrivate: false
        },
        images: [{
          url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop',
          caption: 'Code Review Interface',
          isPrimary: true
        }],
        stats: {
          stars: 312,
          forks: 45,
          views: 1567,
          deployments: 123,
          downloads: 234
        },
        status: 'published',
        license: 'Apache-2.0',
        version: '1.5.2'
      },
      {
        title: 'Voice Transcriber',
        description: 'Real-time speech-to-text transcription with high accuracy',
        longDescription: 'A powerful voice transcription tool using OpenAI\'s Whisper model. Supports multiple languages and provides real-time transcription with high accuracy.',
        category: 'Audio Processing',
        tags: ['AI', 'Audio', 'Transcription', 'Whisper', 'Speech'],
        techStack: ['React', 'WebRTC', 'Whisper'],
        author: users[3]._id,
        connector: 'Replicate',
        connectorConfig: {
          replicateModel: 'openai/whisper',
          apiEndpoint: 'https://api.replicate.com/v1/predictions'
        },
        repository: {
          url: 'https://github.com/audiolabs/voice-transcriber',
          branch: 'main',
          isPrivate: false
        },
        images: [{
          url: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=300&fit=crop',
          caption: 'Voice Transcription Interface',
          isPrimary: true
        }],
        stats: {
          stars: 156,
          forks: 19,
          views: 678,
          deployments: 45,
          downloads: 89
        },
        status: 'published',
        license: 'MIT',
        version: '1.0.3'
      },
      {
        title: 'Document Analyzer',
        description: 'Extract insights and summaries from documents using AI',
        longDescription: 'An intelligent document analysis tool that can extract key information, generate summaries, and answer questions about your documents using advanced NLP techniques.',
        category: 'Document Processing',
        tags: ['AI', 'Documents', 'Analysis', 'NLP', 'Summarization'],
        techStack: ['Vue.js', 'Python', 'LangChain'],
        author: users[4]._id,
        connector: 'HuggingFace',
        connectorConfig: {
          huggingfaceSpace: 'docai/document-analyzer',
          apiEndpoint: 'https://huggingface.co/spaces/docai/document-analyzer'
        },
        repository: {
          url: 'https://github.com/docai/document-analyzer',
          branch: 'main',
          isPrivate: false
        },
        images: [{
          url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
          caption: 'Document Analysis Dashboard',
          isPrimary: true
        }],
        stats: {
          stars: 203,
          forks: 34,
          views: 945,
          deployments: 78,
          downloads: 145
        },
        status: 'published',
        license: 'MIT',
        version: '1.3.1'
      },
      {
        title: 'Style Transfer',
        description: 'Apply artistic styles to your photos using neural networks',
        longDescription: 'Transform your photos with artistic styles using neural style transfer. Choose from various artistic styles or upload your own style reference to create unique artistic renditions.',
        category: 'Image Processing',
        tags: ['AI', 'Style', 'Art', 'Neural Networks', 'Image'],
        techStack: ['React', 'TensorFlow', 'Python'],
        author: users[5]._id,
        connector: 'Replicate',
        connectorConfig: {
          replicateModel: 'reiinakano/arbitrary-image-stylization-v1-256',
          apiEndpoint: 'https://api.replicate.com/v1/predictions'
        },
        repository: {
          url: 'https://github.com/artai/style-transfer',
          branch: 'main',
          isPrivate: false
        },
        images: [{
          url: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop',
          caption: 'Style Transfer Example',
          isPrimary: true
        }],
        stats: {
          stars: 278,
          forks: 41,
          views: 1123,
          deployments: 95,
          downloads: 187
        },
        status: 'published',
        license: 'MIT',
        version: '2.0.1'
      }
    ])

    console.log('Created sample apps')

    // Add some starred apps relationships
    await User.findByIdAndUpdate(users[0]._id, {
      starredApps: [apps[1]._id, apps[2]._id, apps[5]._id]
    })

    await User.findByIdAndUpdate(users[1]._id, {
      starredApps: [apps[0]._id, apps[3]._id]
    })

    console.log('✅ Database seeded successfully!')
    process.exit(0)
  } catch (error) {
    console.error('❌ Seeding failed:', error)
    process.exit(1)
  }
}

seedData()