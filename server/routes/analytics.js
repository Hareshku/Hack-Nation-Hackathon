import express from 'express'
import App from '../models/App.js'
import User from '../models/User.js'
import auth from '../middleware/auth.js'

const router = express.Router()

// Get platform analytics (public)
router.get('/platform', async (req, res) => {
  try {
    const [
      totalApps,
      totalUsers,
      totalDeployments,
      categoryStats,
      connectorStats,
      recentApps
    ] = await Promise.all([
      App.countDocuments({ status: 'published', visibility: 'public' }),
      User.countDocuments(),
      App.aggregate([
        { $match: { status: 'published' } },
        { $group: { _id: null, total: { $sum: '$stats.deployments' } } }
      ]),
      App.aggregate([
        { $match: { status: 'published', visibility: 'public' } },
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      App.aggregate([
        { $match: { status: 'published', visibility: 'public' } },
        { $group: { _id: '$connector', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      App.find({ status: 'published', visibility: 'public' })
        .populate('author', 'username avatar')
        .sort({ createdAt: -1 })
        .limit(5)
        .select('title description category connector stats createdAt')
    ])

    res.json({
      overview: {
        totalApps,
        totalUsers,
        totalDeployments: totalDeployments[0]?.total || 0,
        avgStarsPerApp: totalApps > 0 ?
          await App.aggregate([
            { $match: { status: 'published' } },
            { $group: { _id: null, avg: { $avg: '$stats.stars' } } }
          ]).then(result => Math.round(result[0]?.avg || 0)) : 0
      },
      categories: categoryStats,
      connectors: connectorStats,
      recentApps
    })
  } catch (error) {
    console.error('Platform analytics error:', error)
    res.status(500).json({ error: 'Failed to fetch platform analytics' })
  }
})

// Get trending apps
router.get('/trending', async (req, res) => {
  try {
    const { period = '7d', limit = 10 } = req.query

    let dateFilter = {}
    const now = new Date()

    switch (period) {
      case '24h':
        dateFilter = { $gte: new Date(now - 24 * 60 * 60 * 1000) }
        break
      case '7d':
        dateFilter = { $gte: new Date(now - 7 * 24 * 60 * 60 * 1000) }
        break
      case '30d':
        dateFilter = { $gte: new Date(now - 30 * 24 * 60 * 60 * 1000) }
        break
      default:
        dateFilter = { $gte: new Date(now - 7 * 24 * 60 * 60 * 1000) }
    }

    const trendingApps = await App.find({
      status: 'published',
      visibility: 'public',
      updatedAt: dateFilter
    })
      .populate('author', 'username avatar')
      .sort({
        'stats.views': -1,
        'stats.stars': -1,
        'stats.deployments': -1
      })
      .limit(parseInt(limit))

    res.json({ apps: trendingApps })
  } catch (error) {
    console.error('Trending apps error:', error)
    res.status(500).json({ error: 'Failed to fetch trending apps' })
  }
})

// Get app analytics (owner only)
router.get('/app/:id', auth, async (req, res) => {
  try {
    const app = await App.findById(req.params.id)

    if (!app) {
      return res.status(404).json({ error: 'App not found' })
    }

    // Check if user is the owner
    if (app.author.toString() !== req.userId) {
      return res.status(403).json({ error: 'Access denied' })
    }

    // Get detailed analytics for the app
    const analytics = {
      overview: {
        views: app.stats.views,
        stars: app.stats.stars,
        forks: app.stats.forks,
        deployments: app.stats.deployments,
        downloads: app.stats.downloads
      },
      // In a real implementation, you would track these metrics over time
      viewsOverTime: [
        { date: '2024-01-01', views: 10 },
        { date: '2024-01-02', views: 15 },
        { date: '2024-01-03', views: 22 },
        // ... more data points
      ],
      topReferrers: [
        { source: 'Direct', visits: 45 },
        { source: 'GitHub', visits: 23 },
        { source: 'Twitter', visits: 12 },
        { source: 'Google', visits: 8 }
      ],
      deploymentsByRegion: [
        { region: 'US-East', count: 15 },
        { region: 'EU-West', count: 8 },
        { region: 'Asia-Pacific', count: 5 }
      ]
    }

    res.json({ analytics })
  } catch (error) {
    console.error('App analytics error:', error)
    res.status(500).json({ error: 'Failed to fetch app analytics' })
  }
})

// Get user analytics (owner only)
router.get('/user', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId)

    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    // Get user's apps analytics
    const userApps = await App.find({ author: req.userId })

    const analytics = {
      overview: {
        totalApps: userApps.length,
        totalViews: userApps.reduce((sum, app) => sum + app.stats.views, 0),
        totalStars: userApps.reduce((sum, app) => sum + app.stats.stars, 0),
        totalForks: userApps.reduce((sum, app) => sum + app.stats.forks, 0),
        totalDeployments: userApps.reduce((sum, app) => sum + app.stats.deployments, 0)
      },
      topApps: userApps
        .sort((a, b) => b.stats.views - a.stats.views)
        .slice(0, 5)
        .map(app => ({
          id: app._id,
          title: app.title,
          views: app.stats.views,
          stars: app.stats.stars,
          category: app.category
        })),
      categoryBreakdown: userApps.reduce((acc, app) => {
        acc[app.category] = (acc[app.category] || 0) + 1
        return acc
      }, {}),
      connectorUsage: userApps.reduce((acc, app) => {
        acc[app.connector] = (acc[app.connector] || 0) + 1
        return acc
      }, {})
    }

    res.json({ analytics })
  } catch (error) {
    console.error('User analytics error:', error)
    res.status(500).json({ error: 'Failed to fetch user analytics' })
  }
})

// Track app interaction
router.post('/track', async (req, res) => {
  try {
    const { appId, action, metadata } = req.body

    if (!appId || !action) {
      return res.status(400).json({ error: 'App ID and action are required' })
    }

    const app = await App.findById(appId)
    if (!app) {
      return res.status(404).json({ error: 'App not found' })
    }

    // Track different actions
    switch (action) {
      case 'view':
        await app.incrementStat('views')
        break
      case 'deploy':
        await app.incrementStat('deployments')
        break
      case 'download':
        await app.incrementStat('downloads')
        break
      default:
        return res.status(400).json({ error: 'Invalid action' })
    }

    // In a real implementation, you would also store detailed tracking data
    // with timestamps, user info, etc. for analytics

    res.json({ message: 'Interaction tracked successfully' })
  } catch (error) {
    console.error('Track interaction error:', error)
    res.status(500).json({ error: 'Failed to track interaction' })
  }
})

export default router