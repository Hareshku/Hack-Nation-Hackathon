# Replicate Hub - AI Apps Library

A full-stack Canva-style platform for hosting, browsing, and deploying AI applications instantly. Built with React, Node.js, Express, MongoDB, and Tailwind CSS.

## 🚀 Features

### Core MVP Features ✅
- **App Library UI** - Search, filter, and preview AI apps by category, tech stack, or use case
- **One-Click Clone & Run** - Instantly deploy an app with minimal setup
- **Connector Layer** - Integration with platforms like Replicate, HuggingFace, Cursor, and Lovable
- **Open Source Sharing** - Community-driven platform for sharing AI applications
- **User Authentication** - GitHub OAuth and email/password registration
- **App Management** - Create, update, delete, star, and fork applications
- **Analytics** - Track app views, deployments, and user engagement
- **Responsive Design** - Works seamlessly on desktop and mobile devices

### Backend Features ✅
- **RESTful API** - Complete backend API with authentication and authorization
- **Database Integration** - MongoDB with Mongoose ODM
- **File Upload** - Image upload for app screenshots
- **Real-time Analytics** - Track app interactions and usage statistics
- **Connector APIs** - Integration endpoints for external platforms
- **Security** - JWT authentication, rate limiting, input validation

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **Multer** - File upload handling
- **Bcrypt** - Password hashing

## 📦 Installation & Setup

### Prerequisites
- Node.js 16+ 
- MongoDB (local or cloud)
- Git

### Quick Start

1. **Clone the repository:**
```bash
git clone <repository-url>
cd replicate-hub
```

2. **Install all dependencies:**
```bash
npm run install:all
```

3. **Set up environment variables:**

**Frontend (.env):**
```bash
VITE_API_URL=http://localhost:5000/api
VITE_GITHUB_CLIENT_ID=your-github-client-id
```

**Backend (server/.env):**
```bash
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/replicate-hub
JWT_SECRET=your-super-secret-jwt-key
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
REPLICATE_API_TOKEN=your-replicate-api-token
HUGGINGFACE_API_TOKEN=your-huggingface-api-token
FRONTEND_URL=http://localhost:5173
```

4. **Start MongoDB** (if running locally)

5. **Seed the database:**
```bash
npm run server:seed
```

6. **Start both frontend and backend:**
```bash
npm run dev:full
```

7. **Access the application:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

### Individual Commands

**Frontend only:**
```bash
npm run dev          # Start frontend dev server
npm run build        # Build for production
npm run preview      # Preview production build
```

**Backend only:**
```bash
npm run server:dev   # Start backend dev server
npm run server:start # Start backend production server
npm run server:seed  # Seed database with sample data
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Navigation header
│   ├── SearchBar.jsx       # Search functionality
│   ├── FilterSidebar.jsx   # Category and tech stack filters
│   ├── AppGrid.jsx         # Grid layout for apps
│   ├── AppCard.jsx         # Individual app card
│   └── AppModal.jsx        # Detailed app view modal
├── App.jsx                 # Main application component
├── main.jsx               # Application entry point
└── index.css              # Global styles and Tailwind imports
```

## 🎯 Core Features

### App Discovery
- Browse AI applications by category (Image Generation, Chatbots, Developer Tools, etc.)
- Filter by tech stack (React, Python, Node.js, etc.)
- Real-time search functionality
- Popular suggestions and quick filters

### App Details
- Comprehensive app information including description, tags, and tech stack
- GitHub-style statistics (stars, forks, last updated)
- One-click deployment options
- Connector integration status

### Responsive Design
- Mobile-first approach
- Collapsible navigation for mobile devices
- Adaptive grid layouts
- Touch-friendly interactions

## 🔌 Connector Integration

The platform supports integration with various AI and development platforms:

- **Replicate** - Model hosting and deployment
- **HuggingFace** - AI model repository
- **Cursor** - AI-powered code editor
- **Lovable** - App generation platform

## 🎨 Design System

The application uses a consistent design system with:

- **Primary Colors**: Blue-based palette for actions and highlights
- **Typography**: System fonts with clear hierarchy
- **Components**: Reusable button styles, cards, and form elements
- **Animations**: Smooth transitions and hover effects

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

Build the project for production:

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment to any static hosting service.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🎯 Future Enhancements

- [ ] User authentication with GitHub
- [ ] App submission and review system
- [ ] Advanced filtering and sorting options
- [ ] Integration with more AI platforms
- [ ] Analytics and usage tracking
- [ ] Community features (comments, ratings)
- [ ] Private app libraries for enterprises
##
 🏗️ Project Structure

```
replicate-hub/
├── src/                          # Frontend source code
│   ├── components/               # React components
│   │   ├── Header.jsx           # Navigation header
│   │   ├── SearchBar.jsx        # Search functionality
│   │   ├── FilterSidebar.jsx    # Filters and categories
│   │   ├── AppGrid.jsx          # App grid layout
│   │   ├── AppCard.jsx          # Individual app cards
│   │   ├── AppModal.jsx         # App detail modal
│   │   └── LoadingSpinner.jsx   # Loading component
│   ├── services/                # API services
│   │   └── api.js              # API client
│   ├── App.jsx                 # Main app component
│   ├── main.jsx               # App entry point
│   └── index.css              # Global styles
├── server/                      # Backend source code
│   ├── models/                 # Database models
│   │   ├── User.js            # User model
│   │   └── App.js             # App model
│   ├── routes/                # API routes
│   │   ├── auth.js           # Authentication routes
│   │   ├── apps.js           # App CRUD routes
│   │   ├── users.js          # User management routes
│   │   ├── connectors.js     # External API integrations
│   │   └── analytics.js      # Analytics routes
│   ├── middleware/            # Express middleware
│   │   ├── auth.js           # JWT authentication
│   │   ├── validation.js     # Input validation
│   │   └── upload.js         # File upload handling
│   ├── scripts/              # Utility scripts
│   │   └── seed.js          # Database seeding
│   └── server.js            # Express server setup
├── public/                    # Static assets
├── uploads/                   # Uploaded files (created automatically)
└── README.md                 # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/github` - GitHub OAuth
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Apps
- `GET /api/apps` - Get all apps (with filtering)
- `GET /api/apps/:id` - Get single app
- `POST /api/apps` - Create new app
- `PUT /api/apps/:id` - Update app
- `DELETE /api/apps/:id` - Delete app
- `POST /api/apps/:id/star` - Star/unstar app
- `POST /api/apps/:id/fork` - Fork app

### Users
- `GET /api/users/:username` - Get user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users/:username/apps` - Get user's apps
- `POST /api/users/:username/follow` - Follow/unfollow user

### Analytics
- `GET /api/analytics/platform` - Platform statistics
- `GET /api/analytics/trending` - Trending apps
- `POST /api/analytics/track` - Track interactions

### Connectors
- `GET /api/connectors/status` - Connector status
- `POST /api/connectors/replicate/test` - Test Replicate connection
- `POST /api/connectors/huggingface/test` - Test HuggingFace connection

## 🎯 Core Features Implementation

### 1. App Library UI ✅
- **Search**: Real-time search across titles, descriptions, and tags
- **Filtering**: Category, tech stack, and connector filters
- **Sorting**: By popularity, date, stars, views
- **Pagination**: Efficient loading of large app collections
- **Responsive Grid**: Adaptive layout for all screen sizes

### 2. One-Click Clone & Run ✅
- **Deploy Button**: Direct integration with hosting platforms
- **Clone Repository**: GitHub integration for code access
- **Quick Setup**: Pre-configured environment templates
- **Status Tracking**: Real-time deployment status updates

### 3. Connector Layer ✅
- **Replicate**: Model deployment and management
- **HuggingFace**: Spaces integration and model hosting
- **GitHub**: Repository management and OAuth
- **Cursor/Lovable**: Coming soon integrations
- **Webhook Support**: Real-time status updates

### 4. Open Source Sharing ✅
- **Community Profiles**: User profiles with stats and portfolios
- **App Submission**: Easy app publishing workflow
- **Forking System**: GitHub-style app forking
- **Star System**: Community-driven app rating
- **Analytics**: Detailed usage and engagement metrics

## 🔒 Security Features

- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - Bcrypt for secure password storage
- **Rate Limiting** - API abuse prevention
- **Input Validation** - Joi schema validation
- **CORS Protection** - Cross-origin request security
- **Helmet.js** - Security headers
- **File Upload Security** - Type and size validation

## 📊 Analytics & Monitoring

- **App Metrics**: Views, stars, forks, deployments
- **User Analytics**: Profile views, app creation stats
- **Platform Statistics**: Total apps, users, deployments
- **Trending Algorithms**: Time-based popularity scoring
- **Interaction Tracking**: Detailed user behavior analytics

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy dist/ folder
```

### Backend (Railway/Heroku/DigitalOcean)
```bash
cd server
npm install --production
npm start
```

### Database (MongoDB Atlas)
- Create MongoDB Atlas cluster
- Update MONGODB_URI in environment variables
- Run seed script for initial data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🎯 Future Enhancements

### Planned Features
- [ ] Real-time collaboration on apps
- [ ] Advanced analytics dashboard
- [ ] Enterprise features (private libraries, SSO)
- [ ] Mobile app (React Native)
- [ ] AI-powered app recommendations
- [ ] Integrated code editor
- [ ] Docker containerization
- [ ] CI/CD pipeline integration
- [ ] Multi-language support
- [ ] Advanced search with AI

### Connector Roadmap
- [ ] Cursor IDE integration
- [ ] Lovable app generator
- [ ] Vercel deployment
- [ ] AWS integration
- [ ] Google Cloud Platform
- [ ] Azure integration

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Join our community discussions
4. Contact the maintainers

---

**Built with ❤️ by the Replicate Hub Team**

*Empowering the AI community to build, share, and deploy applications faster than ever before.*