import express from 'express'
import jwt from 'jsonwebtoken'
import axios from 'axios'
import User from '../models/User.js'
import { validateRegistration, validateLogin } from '../middleware/validation.js'
import auth from '../middleware/auth.js'

const router = express.Router()

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

// Register new user
router.post('/register', validateRegistration, async (req, res) => {
  try {
    const { username, email, password } = req.body

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }]
    })

    if (existingUser) {
      return res.status(400).json({
        error: 'User already exists',
        field: existingUser.email === email ? 'email' : 'username'
      })
    }

    // Create new user
    const user = new User({
      username,
      email,
      password
    })

    await user.save()

    // Generate token
    const token = generateToken(user._id)

    res.status(201).json({
      message: 'User created successfully',
      token,
      user
    })
  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({ error: 'Failed to create user' })
  }
})

// Login user
router.post('/login', validateLogin, async (req, res) => {
  try {
    const { email, password } = req.body

    // Find user by email
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    // Check password
    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    // Generate token
    const token = generateToken(user._id)

    res.json({
      message: 'Login successful',
      token,
      user
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: 'Login failed' })
  }
})

// GitHub OAuth callback
router.post('/github', async (req, res) => {
  try {
    const { code } = req.body

    if (!code) {
      return res.status(400).json({ error: 'Authorization code required' })
    }

    // Exchange code for access token
    const tokenResponse = await axios.post('https://github.com/login/oauth/access_token', {
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code
    }, {
      headers: {
        'Accept': 'application/json'
      }
    })

    const { access_token } = tokenResponse.data

    if (!access_token) {
      return res.status(400).json({ error: 'Failed to get access token' })
    }

    // Get user info from GitHub
    const userResponse = await axios.get('https://api.github.com/user', {
      headers: {
        'Authorization': `token ${access_token}`
      }
    })

    const githubUser = userResponse.data

    // Check if user exists
    let user = await User.findOne({ githubId: githubUser.id.toString() })

    if (!user) {
      // Create new user
      user = new User({
        username: githubUser.login,
        email: githubUser.email || `${githubUser.login}@github.local`,
        githubId: githubUser.id.toString(),
        avatar: githubUser.avatar_url,
        bio: githubUser.bio || '',
        website: githubUser.blog || '',
        location: githubUser.location || '',
        isVerified: true
      })

      await user.save()
    } else {
      // Update existing user
      user.avatar = githubUser.avatar_url
      user.bio = githubUser.bio || user.bio
      user.website = githubUser.blog || user.website
      user.location = githubUser.location || user.location
      await user.save()
    }

    // Generate token
    const token = generateToken(user._id)

    res.json({
      message: 'GitHub authentication successful',
      token,
      user
    })
  } catch (error) {
    console.error('GitHub auth error:', error)
    res.status(500).json({ error: 'GitHub authentication failed' })
  }
})

// Get current user
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json({ user })
  } catch (error) {
    console.error('Get user error:', error)
    res.status(500).json({ error: 'Failed to get user' })
  }
})

// Refresh token
router.post('/refresh', auth, async (req, res) => {
  try {
    const token = generateToken(req.userId)
    res.json({ token })
  } catch (error) {
    console.error('Token refresh error:', error)
    res.status(500).json({ error: 'Failed to refresh token' })
  }
})

// Logout (client-side token removal)
router.post('/logout', (req, res) => {
  res.json({ message: 'Logout successful' })
})

export default router