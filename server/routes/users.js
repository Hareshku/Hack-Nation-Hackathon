import express from 'express'
import User from '../models/User.js'
import App from '../models/App.js'
import auth from '../middleware/auth.js'
import upload from '../middleware/upload.js'

const router = express.Router()

// Get user profile
router.get('/:username', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username })
      .select('-password -email')

    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    // Get user's apps
    const apps = await App.find({
      author: user._id,
      status: 'published',
      visibility: 'public'
    })
      .select('title description category techStack connector stats createdAt images')
      .sort({ createdAt: -1 })
      .limit(10)

    res.json({
      user,
      apps,
      totalApps: apps.length
    })
  } catch (error) {
    console.error('Get user profile error:', error)
    res.status(500).json({ error: 'Failed to fetch user profile' })
  }
})

// Update user profile
router.put('/profile', auth, upload.single('avatar'), async (req, res) => {
  try {
    const { bio, website, location, preferences } = req.body
    const updateData = {}

    if (bio !== undefined) updateData.bio = bio
    if (website !== undefined) updateData.website = website
    if (location !== undefined) updateData.location = location
    if (preferences) {
      updateData.preferences = typeof preferences === 'string'
        ? JSON.parse(preferences)
        : preferences
    }

    // Handle avatar upload
    if (req.file) {
      updateData.avatar = `/uploads/${req.file.filename}`
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      updateData,
      { new: true, runValidators: true }
    )

    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json({
      message: 'Profile updated successfully',
      user
    })
  } catch (error) {
    console.error('Update profile error:', error)
    res.status(500).json({ error: 'Failed to update profile' })
  }
})

// Get user's apps
router.get('/:username/apps', async (req, res) => {
  try {
    const { page = 1, limit = 12, status = 'published' } = req.query

    const user = await User.findOne({ username: req.params.username })
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    const filter = { author: user._id }

    // Only show public apps for other users
    if (req.userId !== user._id.toString()) {
      filter.status = 'published'
      filter.visibility = 'public'
    } else if (status !== 'all') {
      filter.status = status
    }

    const skip = (parseInt(page) - 1) * parseInt(limit)

    const [apps, total] = await Promise.all([
      App.find(filter)
        .populate('author', 'username avatar')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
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
    console.error('Get user apps error:', error)
    res.status(500).json({ error: 'Failed to fetch user apps' })
  }
})

// Get user's starred apps
router.get('/:username/starred', auth, async (req, res) => {
  try {
    const { page = 1, limit = 12 } = req.query

    const user = await User.findOne({ username: req.params.username })
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    // Only allow users to see their own starred apps
    if (req.userId !== user._id.toString()) {
      return res.status(403).json({ error: 'Access denied' })
    }

    const skip = (parseInt(page) - 1) * parseInt(limit)

    const starredApps = user.starredApps || []
    const total = starredApps.length

    const apps = await App.find({
      _id: { $in: starredApps },
      status: 'published'
    })
      .populate('author', 'username avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))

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
    console.error('Get starred apps error:', error)
    res.status(500).json({ error: 'Failed to fetch starred apps' })
  }
})

// Follow/unfollow user
router.post('/:username/follow', auth, async (req, res) => {
  try {
    const targetUser = await User.findOne({ username: req.params.username })
    if (!targetUser) {
      return res.status(404).json({ error: 'User not found' })
    }

    if (targetUser._id.toString() === req.userId) {
      return res.status(400).json({ error: 'Cannot follow yourself' })
    }

    const currentUser = await User.findById(req.userId)
    const isFollowing = currentUser.following?.includes(targetUser._id)

    if (isFollowing) {
      // Unfollow
      await User.findByIdAndUpdate(req.userId, {
        $pull: { following: targetUser._id }
      })
      await User.findByIdAndUpdate(targetUser._id, {
        $pull: { followers: req.userId },
        $inc: { 'stats.followers': -1 }
      })
      await User.findByIdAndUpdate(req.userId, {
        $inc: { 'stats.following': -1 }
      })
    } else {
      // Follow
      await User.findByIdAndUpdate(req.userId, {
        $addToSet: { following: targetUser._id }
      })
      await User.findByIdAndUpdate(targetUser._id, {
        $addToSet: { followers: req.userId },
        $inc: { 'stats.followers': 1 }
      })
      await User.findByIdAndUpdate(req.userId, {
        $inc: { 'stats.following': 1 }
      })
    }

    res.json({
      message: isFollowing ? 'User unfollowed' : 'User followed',
      following: !isFollowing
    })
  } catch (error) {
    console.error('Follow user error:', error)
    res.status(500).json({ error: 'Failed to follow user' })
  }
})

// Get user's followers
router.get('/:username/followers', async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query

    const user = await User.findOne({ username: req.params.username })
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    const skip = (parseInt(page) - 1) * parseInt(limit)
    const followers = user.followers || []

    const followerUsers = await User.find({
      _id: { $in: followers }
    })
      .select('username avatar bio stats.appsCreated')
      .skip(skip)
      .limit(parseInt(limit))

    res.json({
      followers: followerUsers,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(followers.length / parseInt(limit)),
        total: followers.length,
        limit: parseInt(limit)
      }
    })
  } catch (error) {
    console.error('Get followers error:', error)
    res.status(500).json({ error: 'Failed to fetch followers' })
  }
})

// Get user's following
router.get('/:username/following', async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query

    const user = await User.findOne({ username: req.params.username })
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    const skip = (parseInt(page) - 1) * parseInt(limit)
    const following = user.following || []

    const followingUsers = await User.find({
      _id: { $in: following }
    })
      .select('username avatar bio stats.appsCreated')
      .skip(skip)
      .limit(parseInt(limit))

    res.json({
      following: followingUsers,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(following.length / parseInt(limit)),
        total: following.length,
        limit: parseInt(limit)
      }
    })
  } catch (error) {
    console.error('Get following error:', error)
    res.status(500).json({ error: 'Failed to fetch following' })
  }
})

export default router