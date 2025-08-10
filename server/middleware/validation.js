import Joi from 'joi'

// User registration validation
export const validateRegistration = (req, res, next) => {
  const schema = Joi.object({
    username: Joi.string()
      .alphanum()
      .min(3)
      .max(30)
      .required()
      .messages({
        'string.alphanum': 'Username must contain only letters and numbers',
        'string.min': 'Username must be at least 3 characters long',
        'string.max': 'Username must be less than 30 characters long'
      }),
    email: Joi.string()
      .email()
      .required()
      .messages({
        'string.email': 'Please provide a valid email address'
      }),
    password: Joi.string()
      .min(6)
      .required()
      .messages({
        'string.min': 'Password must be at least 6 characters long'
      })
  })

  const { error } = schema.validate(req.body)
  if (error) {
    return res.status(400).json({
      error: 'Validation failed',
      details: error.details[0].message
    })
  }

  next()
}

// User login validation
export const validateLogin = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string()
      .email()
      .required()
      .messages({
        'string.email': 'Please provide a valid email address'
      }),
    password: Joi.string()
      .required()
      .messages({
        'any.required': 'Password is required'
      })
  })

  const { error } = schema.validate(req.body)
  if (error) {
    return res.status(400).json({
      error: 'Validation failed',
      details: error.details[0].message
    })
  }

  next()
}

// App validation
export const validateApp = (req, res, next) => {
  const schema = Joi.object({
    title: Joi.string()
      .min(3)
      .max(100)
      .required()
      .messages({
        'string.min': 'Title must be at least 3 characters long',
        'string.max': 'Title must be less than 100 characters long'
      }),
    description: Joi.string()
      .min(10)
      .max(500)
      .required()
      .messages({
        'string.min': 'Description must be at least 10 characters long',
        'string.max': 'Description must be less than 500 characters long'
      }),
    longDescription: Joi.string()
      .max(2000)
      .optional(),
    category: Joi.string()
      .valid(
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
      )
      .required(),
    tags: Joi.alternatives()
      .try(
        Joi.array().items(Joi.string().max(30)),
        Joi.string()
      )
      .required(),
    techStack: Joi.alternatives()
      .try(
        Joi.array().items(Joi.string()),
        Joi.string()
      )
      .required(),
    connector: Joi.string()
      .valid('Replicate', 'HuggingFace', 'Cursor', 'Lovable', 'Custom')
      .required(),
    connectorConfig: Joi.alternatives()
      .try(
        Joi.object(),
        Joi.string()
      )
      .optional(),
    repository: Joi.alternatives()
      .try(
        Joi.object({
          url: Joi.string().uri().required(),
          branch: Joi.string().default('main'),
          isPrivate: Joi.boolean().default(false)
        }),
        Joi.string()
      )
      .required(),
    demo: Joi.alternatives()
      .try(
        Joi.object({
          url: Joi.string().uri().optional(),
          embedCode: Joi.string().optional()
        }),
        Joi.string()
      )
      .optional(),
    installation: Joi.alternatives()
      .try(
        Joi.object({
          requirements: Joi.array().items(Joi.string()).optional(),
          steps: Joi.array().items(Joi.string()).optional(),
          dockerSupport: Joi.boolean().default(false),
          dockerImage: Joi.string().optional()
        }),
        Joi.string()
      )
      .optional(),
    usage: Joi.alternatives()
      .try(
        Joi.object({
          examples: Joi.array().items(Joi.string()).optional(),
          apiDocs: Joi.string().optional(),
          tutorials: Joi.array().items(Joi.string()).optional()
        }),
        Joi.string()
      )
      .optional(),
    license: Joi.string()
      .valid('MIT', 'Apache-2.0', 'GPL-3.0', 'BSD-3-Clause', 'Custom', 'Proprietary')
      .default('MIT'),
    version: Joi.string()
      .pattern(/^\d+\.\d+\.\d+$/)
      .default('1.0.0')
      .messages({
        'string.pattern.base': 'Version must be in format x.y.z (e.g., 1.0.0)'
      })
  })

  const { error } = schema.validate(req.body)
  if (error) {
    return res.status(400).json({
      error: 'Validation failed',
      details: error.details[0].message
    })
  }

  next()
}