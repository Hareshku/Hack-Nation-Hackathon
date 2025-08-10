import { X, Star, GitFork, Clock, ExternalLink, Play, Download, Code } from 'lucide-react'

export default function AppModal({ app, onClose }) {
  if (!app) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <img
              src={app.image}
              alt={app.title}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{app.title}</h2>
              <p className="text-gray-600">by {app.author}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                <p className="text-gray-700 leading-relaxed">{app.description}</p>
              </div>

              {/* Tags */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {app.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {app.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-primary-50 text-primary-700 text-sm px-3 py-1 rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>One-click deployment with {app.connector}</li>
                  <li>Pre-configured environment and dependencies</li>
                  <li>Customizable UI components</li>
                  <li>API integration ready</li>
                  <li>Open source and community-driven</li>
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Actions */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="space-y-3">
                  <button className="btn-primary w-full flex items-center justify-center gap-2">
                    <Play size={16} />
                    Deploy Now
                  </button>
                  <button className="btn-secondary w-full flex items-center justify-center gap-2">
                    <Download size={16} />
                    Clone Repository
                  </button>
                  <button className="btn-secondary w-full flex items-center justify-center gap-2">
                    <Code size={16} />
                    View Source
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Statistics</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Star size={16} className="text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600">Stars</span>
                    </div>
                    <span className="font-medium">{app.stars}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <GitFork size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-600">Forks</span>
                    </div>
                    <span className="font-medium">{app.forks}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Clock size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-600">Updated</span>
                    </div>
                    <span className="font-medium">{app.lastUpdated}</span>
                  </div>
                </div>
              </div>

              {/* Connector Info */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Connector</h4>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <ExternalLink size={16} className="text-primary-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{app.connector}</p>
                    <p className="text-sm text-gray-500">Ready to deploy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}