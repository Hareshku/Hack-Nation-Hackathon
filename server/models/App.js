import mongoose from 'mongoose'

const appSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    maxlength: 500
  },
  longDescription: {
    type: String,
    maxlength: 2000
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Image Generation',
      'Chatbots',
      'Developer Tools',
      'Audio Processing',
      'Document Processing',
      'Image Processing',
      'Video Processing',
      'Natural Language',
      'Computer Vision',
      'Data Analysis',
      'Other'
    ]
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: 30
  }],
  techStack: [{
    type: String,
    required: true,
    enum: [
      'React',
      'Vue.js',
      'Angular',
      'Next.js',
      'Nuxt.js',
      'Python',
      'Node.js',
      'FastAPI',
      'Flask',
      'Django',
      'TensorFlow',
      'PyTorch',
      'OpenAI',
      'Hugging Face',
      'LangChain',
      'Streamlit',
      'Gradio',
      'Other'
    ]
  }],
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  collaborators: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    role: {
      type: String,
      enum: ['maintainer', 'contributor'],
      default: 'contributor'
    }
  }],
  connector: {
    type: String,
    required: true,
    enum: ['Replicate', 'HuggingFace', 'Cursor', 'Lovable', 'Custom']
  },
  connectorConfig: {
    replicateModel: String,
    huggingfaceSpace: String,
    repositoryUrl: String,
    deploymentUrl: String,
    apiEndpoint: String
  },
  repository: {
    url: {
      type: String,
      required: true
    },
    branch: {
      type: String,
      default: 'main'
    },
    isPrivate: {
      type: Boolean,
      default: false
    }
  },
  images: [{
    url: String,
    caption: String,
    isPrimary: { type: Boolean, default: false }
  }],
  demo: {
    url: String,
    embedCode: String
  },
  installation: {
    requirements: [String],
    steps: [String],
    dockerSupport: { type: Boolean, default: false },
    dockerImage: String
  },
  usage: {
    examples: [String],
    apiDocs: String,
    tutorials: [String]
  },
  stats: {
    stars: { type: Number, default: 0 },
    forks: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
    deployments: { type: Number, default: 0 },
    downloads: { type: Number, default: 0 }
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived', 'under_review'],
    default: 'draft'
  },
  visibility: {
    type: String,
    enum: ['public', 'private', 'unlisted'],
    default: 'public'
  },
  license: {
    type: String,
    enum: ['MIT', 'Apache-2.0', 'GPL-3.0', 'BSD-3-Clause', 'Custom', 'Proprietary'],
    default: 'MIT'
  },
  version: {
    type: String,
    default: '1.0.0'
  },
  changelog: [{
    version: String,
    changes: [String],
    date: { type: Date, default: Date.now }
  }],
  featured: {
    type: Boolean,
    default: false
  },
  featuredAt: Date,
  lastDeployment: Date,
  healthStatus: {
    type: String,
    enum: ['healthy', 'warning', 'error', 'unknown'],
    default: 'unknown'
  }
}, {
  timestamps: true
})

// Indexes for better query performance
appSchema.index({ category: 1, status: 1 })
appSchema.index({ tags: 1 })
appSchema.index({ techStack: 1 })
appSchema.index({ connector: 1 })
appSchema.index({ 'stats.stars': -1 })
appSchema.index({ createdAt: -1 })
appSchema.index({ featured: 1, featuredAt: -1 })

// Virtual for primary image
appSchema.virtual('primaryImage').get(function () {
  const primary = this.images.find(img => img.isPrimary)
  return primary ? primary.url : (this.images[0] ? this.images[0].url : null)
})

// Method to increment stats
appSchema.methods.incrementStat = function (statName) {
  this.stats[statName] = (this.stats[statName] || 0) + 1
  return this.save()
}

export default mongoose.model('App', appSchema)