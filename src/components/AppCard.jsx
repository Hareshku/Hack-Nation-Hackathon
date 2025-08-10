import { Star, GitFork, Clock, ExternalLink } from 'lucide-react'

export default function AppCard({ app, onClick }) {
  return (
    <div
      className="card p-0 cursor-pointer transform hover:scale-105 transition-all duration-200 animate-fade-in"
      onClick={onClick}
    >
      {/* App Image */}
      <div className="relative h-48 bg-gradient-to-br from-primary-50 to-primary-100 rounded-t-xl overflow-hidden">
        <img
          src={app.image}
          alt={app.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <span className="bg-white/90 backdrop-blur-sm text-xs font-medium px-2 py-1 rounded-full text-gray-700">
            {app.connector}
          </span>
        </div>
      </div>

      {/* App Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
            {app.title}
          </h3>
          <button className="text-gray-400 hover:text-primary-600 transition-colors">
            <ExternalLink size={16} />
          </button>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {app.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {app.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
          {app.tags.length > 3 && (
            <span className="text-gray-400 text-xs px-2 py-1">
              +{app.tags.length - 3} more
            </span>
          )}
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1 mb-3">
          {app.techStack.slice(0, 2).map((tech) => (
            <span
              key={tech}
              className="bg-primary-50 text-primary-700 text-xs px-2 py-1 rounded-full font-medium"
            >
              {tech}
            </span>
          ))}
          {app.techStack.length > 2 && (
            <span className="text-primary-600 text-xs px-2 py-1">
              +{app.techStack.length - 2}
            </span>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1">
              <Star size={14} className="text-yellow-400 fill-current" />
              <span>{app.stars}</span>
            </div>
            <div className="flex items-center space-x-1">
              <GitFork size={14} />
              <span>{app.forks}</span>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <Clock size={14} />
            <span>{app.lastUpdated}</span>
          </div>
        </div>

        {/* Author */}
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            by <span className="font-medium text-gray-700">{app.author}</span>
          </p>
        </div>
      </div>
    </div>
  )
}