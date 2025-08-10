import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import FilterSidebar from './components/FilterSidebar.jsx'
import AppGrid from './components/AppGrid.jsx'
import AppModal from './components/AppModal.jsx'
import LoadingSpinner from './components/LoadingSpinner.jsx'
import appsData from './data/apps.json'

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedTechStack, setSelectedTechStack] = useState('All')
  const [selectedApp, setSelectedApp] = useState(null)
  const [apps, setApps] = useState([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({
    current: 1,
    pages: 1,
    total: 0,
    limit: 12
  })

  // Extract unique categories and tech stacks from data
  const categories = ['All', ...new Set(appsData.apps.map(app => app.category))]
  const techStacks = ['All', ...new Set(appsData.apps.flatMap(app => app.techStack))]

  // Filter apps from JSON data
  const filterApps = () => {
    setLoading(true)

    let filtered = appsData.apps

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(app =>
        app.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    // Apply category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(app => app.category === selectedCategory)
    }

    // Apply tech stack filter
    if (selectedTechStack !== 'All') {
      filtered = filtered.filter(app => app.techStack.includes(selectedTechStack))
    }

    setApps(filtered)
    setPagination({
      current: 1,
      pages: Math.ceil(filtered.length / 12),
      total: filtered.length,
      limit: 12
    })

    setTimeout(() => setLoading(false), 300) // Simulate loading
  }

  // Load initial data
  useEffect(() => {
    filterApps()
  }, [])

  // Handle search
  const handleSearch = (query) => {
    setSearchQuery(query)
  }

  // Handle category filter
  const handleCategoryFilter = (category) => {
    setSelectedCategory(category)
  }

  // Handle tech stack filter
  const handleTechStackFilter = (techStack) => {
    setSelectedTechStack(techStack)
  }

  // Refetch when filters change
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      filterApps()
    }, 300) // Debounce search

    return () => clearTimeout(timeoutId)
  }, [searchQuery, selectedCategory, selectedTechStack])

  // Handle app click
  const handleAppClick = (app) => {
    setSelectedApp(app)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Discover AI Applications
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Browse, clone, and deploy AI apps instantly. Start building without starting from scratch.
          </p>
          <SearchBar onSearch={handleSearch} />
        </div>

        <div className="flex gap-8">
          <FilterSidebar
            categories={categories}
            techStacks={techStacks}
            selectedCategory={selectedCategory}
            selectedTechStack={selectedTechStack}
            onCategoryChange={handleCategoryFilter}
            onTechStackChange={handleTechStackFilter}
          />

          <div className="flex-1">
            <div className="mb-4 flex justify-between items-center">
              <p className="text-gray-600">
                {loading ? 'Loading...' : `${pagination.total} apps found`}
              </p>
            </div>

            {loading ? (
              <LoadingSpinner />
            ) : (
              <AppGrid
                apps={apps}
                onAppClick={handleAppClick}
              />
            )}
          </div>
        </div>
      </main>

      {selectedApp && (
        <AppModal
          app={selectedApp}
          onClose={() => setSelectedApp(null)}
        />
      )}
    </div>
  )
}

export default App