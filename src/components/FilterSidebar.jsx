import { ChevronDown, ChevronRight } from 'lucide-react'
import { useState } from 'react'

export default function FilterSidebar({
  categories,
  techStacks,
  selectedCategory,
  selectedTechStack,
  onCategoryChange,
  onTechStackChange
}) {
  const [isCategoryOpen, setIsCategoryOpen] = useState(true)
  const [isTechStackOpen, setIsTechStackOpen] = useState(true)

  return (
    <div className="w-64 bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-fit">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>

      {/* Categories */}
      <div className="mb-6">
        <button
          onClick={() => setIsCategoryOpen(!isCategoryOpen)}
          className="flex items-center justify-between w-full text-left font-medium text-gray-900 mb-3"
        >
          Categories
          {isCategoryOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </button>

        {isCategoryOpen && (
          <div className="space-y-2">
            {categories.map((category) => (
              <label key={category} className="flex items-center">
                <input
                  type="radio"
                  name="category"
                  value={category}
                  checked={selectedCategory === category}
                  onChange={() => onCategoryChange(category)}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="ml-2 text-sm text-gray-700">{category}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Tech Stack */}
      <div className="mb-6">
        <button
          onClick={() => setIsTechStackOpen(!isTechStackOpen)}
          className="flex items-center justify-between w-full text-left font-medium text-gray-900 mb-3"
        >
          Tech Stack
          {isTechStackOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </button>

        {isTechStackOpen && (
          <div className="space-y-2">
            {techStacks.map((techStack) => (
              <label key={techStack} className="flex items-center">
                <input
                  type="radio"
                  name="techStack"
                  value={techStack}
                  checked={selectedTechStack === techStack}
                  onChange={() => onTechStackChange(techStack)}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="ml-2 text-sm text-gray-700">{techStack}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Connector Filter */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-900 mb-3">Connectors</h4>
        <div className="space-y-2">
          {['Replicate', 'HuggingFace', 'Cursor', 'Lovable'].map((connector) => (
            <label key={connector} className="flex items-center">
              <input
                type="checkbox"
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-sm text-gray-700">{connector}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => {
          onCategoryChange('All')
          onTechStackChange('All')
        }}
        className="w-full text-sm text-primary-600 hover:text-primary-700 font-medium"
      >
        Clear all filters
      </button>
    </div>
  )
}