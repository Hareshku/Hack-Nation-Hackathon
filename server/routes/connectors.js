import express from 'express'
import axios from 'axios'
import auth from '../middleware/auth.js'

const router = express.Router()

// Test Replicate connection
router.post('/replicate/test', auth, async (req, res) => {
  try {
    const { model } = req.body

    if (!process.env.REPLICATE_API_TOKEN) {
      return res.status(400).json({
        error: 'Replicate API token not configured'
      })
    }

    const response = await axios.get(`https://api.replicate.com/v1/models/${model}`, {
      headers: {
        'Authorization': `Token ${process.env.REPLICATE_API_TOKEN}`,
        'Content-Type': 'application/json'
      }
    })

    res.json({
      status: 'success',
      model: response.data,
      message: 'Replicate connection successful'
    })
  } catch (error) {
    console.error('Replicate test error:', error)
    res.status(500).json({
      error: 'Failed to connect to Replicate',
      details: error.response?.data || error.message
    })
  }
})

// Deploy to Replicate
router.post('/replicate/deploy', auth, async (req, res) => {
  try {
    const { model, input } = req.body

    if (!process.env.REPLICATE_API_TOKEN) {
      return res.status(400).json({
        error: 'Replicate API token not configured'
      })
    }

    const response = await axios.post('https://api.replicate.com/v1/predictions', {
      version: model,
      input: input
    }, {
      headers: {
        'Authorization': `Token ${process.env.REPLICATE_API_TOKEN}`,
        'Content-Type': 'application/json'
      }
    })

    res.json({
      status: 'success',
      prediction: response.data,
      message: 'Deployment initiated successfully'
    })
  } catch (error) {
    console.error('Replicate deploy error:', error)
    res.status(500).json({
      error: 'Failed to deploy to Replicate',
      details: error.response?.data || error.message
    })
  }
})

// Test HuggingFace connection
router.post('/huggingface/test', auth, async (req, res) => {
  try {
    const { model } = req.body

    if (!process.env.HUGGINGFACE_API_TOKEN) {
      return res.status(400).json({
        error: 'HuggingFace API token not configured'
      })
    }

    const response = await axios.get(`https://huggingface.co/api/models/${model}`, {
      headers: {
        'Authorization': `Bearer ${process.env.HUGGINGFACE_API_TOKEN}`
      }
    })

    res.json({
      status: 'success',
      model: response.data,
      message: 'HuggingFace connection successful'
    })
  } catch (error) {
    console.error('HuggingFace test error:', error)
    res.status(500).json({
      error: 'Failed to connect to HuggingFace',
      details: error.response?.data || error.message
    })
  }
})

// Create HuggingFace Space
router.post('/huggingface/create-space', auth, async (req, res) => {
  try {
    const { name, description, sdk = 'gradio' } = req.body

    if (!process.env.HUGGINGFACE_API_TOKEN) {
      return res.status(400).json({
        error: 'HuggingFace API token not configured'
      })
    }

    const response = await axios.post('https://huggingface.co/api/spaces', {
      name,
      description,
      sdk,
      private: false
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.HUGGINGFACE_API_TOKEN}`,
        'Content-Type': 'application/json'
      }
    })

    res.json({
      status: 'success',
      space: response.data,
      message: 'HuggingFace Space created successfully'
    })
  } catch (error) {
    console.error('HuggingFace create space error:', error)
    res.status(500).json({
      error: 'Failed to create HuggingFace Space',
      details: error.response?.data || error.message
    })
  }
})

// GitHub repository operations
router.post('/github/create-repo', auth, async (req, res) => {
  try {
    const { name, description, private: isPrivate = false } = req.body

    // This would require GitHub App authentication
    // For now, return a mock response
    res.json({
      status: 'success',
      message: 'GitHub integration coming soon',
      repository: {
        name,
        description,
        private: isPrivate,
        url: `https://github.com/user/${name}`
      }
    })
  } catch (error) {
    console.error('GitHub create repo error:', error)
    res.status(500).json({
      error: 'Failed to create GitHub repository',
      details: error.message
    })
  }
})

// Get connector status
router.get('/status', async (req, res) => {
  try {
    const status = {
      replicate: {
        available: !!process.env.REPLICATE_API_TOKEN,
        configured: !!process.env.REPLICATE_API_TOKEN
      },
      huggingface: {
        available: !!process.env.HUGGINGFACE_API_TOKEN,
        configured: !!process.env.HUGGINGFACE_API_TOKEN
      },
      github: {
        available: !!process.env.GITHUB_CLIENT_ID,
        configured: !!(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET)
      },
      cursor: {
        available: false,
        configured: false,
        message: 'Integration coming soon'
      },
      lovable: {
        available: false,
        configured: false,
        message: 'Integration coming soon'
      }
    }

    res.json({ status })
  } catch (error) {
    console.error('Get connector status error:', error)
    res.status(500).json({ error: 'Failed to get connector status' })
  }
})

// Webhook endpoint for deployment status updates
router.post('/webhook/:connector', async (req, res) => {
  try {
    const { connector } = req.params
    const payload = req.body

    console.log(`Webhook received from ${connector}:`, payload)

    // Process webhook based on connector
    switch (connector) {
      case 'replicate':
        // Handle Replicate webhook
        break
      case 'huggingface':
        // Handle HuggingFace webhook
        break
      case 'github':
        // Handle GitHub webhook
        break
      default:
        return res.status(400).json({ error: 'Unknown connector' })
    }

    res.json({ message: 'Webhook processed successfully' })
  } catch (error) {
    console.error('Webhook error:', error)
    res.status(500).json({ error: 'Failed to process webhook' })
  }
})

export default router