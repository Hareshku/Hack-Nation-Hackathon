import express from 'express'
import App from '../models/App.js'
import User from '../models/User.js'
import auth from '../middleware/auth.js'
import { validateApp } from '../middleware/validation.js'
import upload from '../middleware/upload.js'

const router = express.Router()

// Get all apps with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      techStack,
      connector,
      search,
      sort = 'createdAt',
      order = 'desc',
      featured
    } = req.query

    // Build filter object
    const filter = { status: 'published', visibility: 'public' }

    if (category && category !== 'All') {
      filter.category = category
    }

    if (techStack && techStack !== 'All') {
      filter.techStack = { $in: [techStack] }
    }

    if (connector && connector !== 'All') {
      filter.connector = connector
    }

    if (featured === 'true') {
      filter.featured = true
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ]
    }

    // Build sort object
    const sortObj = {}
    if (sort === 'stars') {
      sortObj['stats.stars'] = order === 'desc' ? -1 : 1
    } else if (sort === 'views') {
      sortObj['stats.views'] = order === 'desc' ? -1 : 1
    } else {
      sortObj[sort] = order === 'desc' ? -1 : 1
    }

    // Execute query with pagination
    const skip = (parseInt(page) - 1) * parseInt(limit)

    const [apps, total] = await Promise.all([
      App.find(filter)
        .populate('author', 'username avatar')
        .sort(sortObj)
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      App.countDocuments(filter)
    ])

    res.json({
      apps,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total,
        limit: parseInt(limit)
      }
    })
  } catch (error) {
    console.error('Get apps error:', error)
    res.status(500).json({ error: 'Failed to fetch apps' })
  }
})

// Get single app by ID
router.get('/:id', async (req, res) => {
  try {
    const app = await App.findById(req.params.id)
      .populate('author', 'username avatar bio website')
      .populate('collaborators.user', 'username avatar')

    if (!app) {
      return res.status(404).json({ error: 'App not found' })
    }

    // Increment view count
    await app.incrementStat('views')

    res.json({ app })
  } catch (error) {
    console.error('Get app error:', error)
    res.status(500).json({ error: 'Failed to fetch app' })
  }
})

// Create new app
router.post('/', auth, validateApp, upload.array('images', 5), async (req, res) => {
  try {
    const {
      title,
      description,
      longDescription,
      category,
      tags,
      techStack,
      connector,
      connectorConfig,
      repository,
      demo,
      installation,
      usage,
      license,
      version
    } = req.body

    // Process uploaded images
    const images = req.files ? req.files.map((file, index) => ({
      url: `/uploads/${file.filename}`,
      caption: `Screenshot ${index + 1}`,
      isPrimary: index === 0
    })) : []

    const app = new App({
      title,
      description,
      longDescription,
      category,
      tags: Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim()),
      techStack: Array.isArray(techStack) ? techStack : techStack.split(',').map(t => t.trim()),
      connector,
      connectorConfig: typeof connectorConfig === 'string' ? JSON.parse(connectorConfig) : connectorConfig,
      repository: typeof repository === 'string' ? JSON.parse(repository) : repository,
      demo: typeof demo === 'string' ? JSON.parse(demo) : demo,
      installation: typeof installation === 'string' ? JSON.parse(installation) : installation,
      usage: typeof usage === 'string' ? JSON.parse(usage) : usage,
      license,
      version,
      author: req.userId,
      images,
      status: 'published'
    })

    await app.save()

    // Update user stats
    await User.findByIdAndUpdate(req.userId, {
      $inc: { 'stats.appsCreated': 1 }
    })

    // Populate author info
    await app.populate('author', 'username avatar')

    res.status(201).json({
      message: 'App created successfully',
      app
    })
  } catch (error) {
    console.error('Create app error:', error)
    res.status(500).json({ error: 'Failed to create app' })
  }
})

// Update app
router.put('/:id', auth, validateApp, upload.array('images', 5), async (req, res) => {
  try {
    const app = await App.findById(req.params.id)

    if (!app) {
      return res.status(404).json({ error: 'App not found' })
    }

    // Check if user is the author or collaborator
    const isAuthor = app.author.toString() === req.userId
    const isCollaborator = app.collaborators.some(
      collab => collab.user.toString() === req.userId && collab.role === 'maintainer'
    )

    if (!isAuthor && !isCollaborator) {
      return res.status(403).json({ error: 'Not authorized to update this app' })
    }

    // Update fields
    const updateFields = [
      'title', 'description', 'longDescription', 'category', 'tags',
      'techStack', 'connector', 'connectorConfig', 'repository',
      'demo', 'installation', 'usage', 'license', 'version'
    ]

    updateFields.forEach(field => {
      if (req.body[field] !== undefined) {
        if (field === 'tags' || field === 'techStack') {
          app[field] = Array.isArray(req.body[field])
            ? req.body[field]
            : req.body[field].split(',').map(t => t.trim())
        } else if (typeof req.body[field] === 'string' &&
          ['connectorConfig', 'repository', 'demo', 'installation', 'usage'].includes(field)) {
          app[field] = JSON.parse(req.body[field])
        } else {
          app[field] = req.body[field]
        }
      }
    })

    // Handle new images
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map((file, index) => ({
        url: `/uploads/${file.filename}`,
        caption: `Screenshot ${app.images.length + index + 1}`,
        isPrimary: app.images.length === 0 && index === 0
      }))
      app.images.push(...newImages)
    }

    await app.save()
    await app.populate('author', 'username avatar')

    res.json({
      message: 'App updated successfully',
      app
    })
  } catch (error) {
    console.error('Update app error:', error)
    res.status(500).json({ error: 'Failed to update app' })
  }
})

// Delete app
router.delete('/:id', auth, async (req, res) => {
  try {
    const app = await App.findById(req.params.id)

    if (!app) {
      return res.status(404).json({ error: 'App not found' })
    }

    // Check if user is the author
    if (app.author.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized to delete this app' })
    }

    await App.findByIdAndDelete(req.params.id)

    // Update user stats
    await User.findByIdAndUpdate(req.userId, {
      $inc: { 'stats.appsCreated': -1 }
    })

    res.json({ message: 'App deleted successfully' })
  } catch (error) {
    console.error('Delete app error:', error)
    res.status(500).json({ error: 'Failed to delete app' })
  }
})

// Star/unstar app
router.post('/:id/star', auth, async (req, res) => {
  try {
    const app = await App.findById(req.params.id)
    if (!app) {
      return res.status(404).json({ error: 'App not found' })
    }

    const user = await User.findById(req.userId)
    const hasStarred = user.starredApps?.includes(req.params.id)

    if (hasStarred) {
      // Unstar
      await User.findByIdAndUpdate(req.userId, {
        $pull: { starredApps: req.params.id }
      })
      await app.updateOne({ $inc: { 'stats.stars': -1 } })
    } else {
      // Star
      await User.findByIdAndUpdate(req.userId, {
        $addToSet: { starredApps: req.params.id }
      })
      await app.updateOne({ $inc: { 'stats.stars': 1 } })
    }

    res.json({
      message: hasStarred ? 'App unstarred' : 'App starred',
      starred: !hasStarred
    })
  } catch (error) {
    console.error('Star app error:', error)
    res.status(500).json({ error: 'Failed to star app' })
  }
})

// Fork app
router.post('/:id/fork', auth, async (req, res) => {
  try {
    const originalApp = await App.findById(req.params.id)
    if (!originalApp) {
      return res.status(404).json({ error: 'App not found' })
    }

    // Create forked app
    const forkedApp = new App({
      ...originalApp.toObject(),
      _id: undefined,
      title: `${originalApp.title} (Fork)`,
      author: req.userId,
      stats: {
        stars: 0,
        forks: 0,
        views: 0,
        deployments: 0,
        downloads: 0
      },
      status: 'draft',
      forkedFrom: originalApp._id,
      createdAt: undefined,
      updatedAt: undefined
    })

    await forkedApp.save()

    // Update original app fork count
    await originalApp.updateOne({ $inc: { 'stats.forks': 1 } })

    // Update user stats
    await User.findByIdAndUpdate(req.userId, {
      $inc: { 'stats.appsForked': 1 }
    })

    await forkedApp.populate('author', 'username avatar')

    res.status(201).json({
      message: 'App forked successfully',
      app: forkedApp
    })
  } catch (error) {
    console.error('Fork app error:', error)
    res.status(500).json({ error: 'Failed to fork app' })
  }
})

// Get app categories
router.get('/meta/categories', async (req, res) => {
  try {
    const categories = await App.distinct('category', { status: 'published' })
    res.json({ categories })
  } catch (error) {
    console.error('Get categories error:', error)
    res.status(500).json({ error: 'Failed to fetch categories' })
  }
})

// Get tech stacks
router.get('/meta/tech-stacks', async (req, res) => {
  try {
    const techStacks = await App.distinct('techStack', { status: 'published' })
    res.json({ techStacks })
  } catch (error) {
    console.error('Get tech stacks error:', error)
    res.status(500).json({ error: 'Failed to fetch tech stacks' })
  }
})

export default router