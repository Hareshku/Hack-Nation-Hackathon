import { useState } from 'react'
import { Menu, X, Github, Plus } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary-600">
                Replicate Hub
              </h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-primary-600 font-medium">
              Browse Apps
            </a>
            <a href="#" className="text-gray-700 hover:text-primary-600 font-medium">
              Categories
            </a>
            <a href="#" className="text-gray-700 hover:text-primary-600 font-medium">
              Community
            </a>
            <a href="#" className="text-gray-700 hover:text-primary-600 font-medium">
              Docs
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="btn-secondary flex items-center gap-2">
              <Github size={16} />
              Sign in with GitHub
            </button>
            <button className="btn-primary flex items-center gap-2">
              <Plus size={16} />
              Submit App
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-primary-600"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-gray-700 hover:text-primary-600 font-medium">
                Browse Apps
              </a>
              <a href="#" className="text-gray-700 hover:text-primary-600 font-medium">
                Categories
              </a>
              <a href="#" className="text-gray-700 hover:text-primary-600 font-medium">
                Community
              </a>
              <a href="#" className="text-gray-700 hover:text-primary-600 font-medium">
                Docs
              </a>
              <div className="pt-4 border-t border-gray-200 space-y-2">
                <button className="btn-secondary w-full flex items-center justify-center gap-2">
                  <Github size={16} />
                  Sign in with GitHub
                </button>
                <button className="btn-primary w-full flex items-center justify-center gap-2">
                  <Plus size={16} />
                  Submit App
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}