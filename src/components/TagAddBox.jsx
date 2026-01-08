import React, { useState } from 'react'

const TagAddBox = () => {
    const [formData,setFormData]=useState({
  tags:''
    })
    const [inputValue, setInputValue] = useState('');
  return ( 
     <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Tags (press Enter or comma to add)
              </label>
              <div className="w-full px-3 py-2 border border-gray-600 rounded-md bg-[#1a1a1a] text-white focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent">
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.tags.split(',').map((tag, index) => tag.trim()).filter(tag => tag).map((tag, index) => (
                    <span
                      key={index}
                      className="bg-blue-600 text-white px-2 py-1 rounded-md text-sm flex items-center"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => {
                          const tags = formData.tags.split(',').map(t => t.trim()).filter(t => t && t !== tag);
                          setFormData(prev => ({ ...prev, tags: tags.join(', ') }));
                        }}
                        className="ml-2 text-white hover:text-red-300"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                <input
                  type="text"
             
                 value={inputValue}

                  onChange={(e) => {
                    setInputValue(e.target.value)
                  }
                   
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter'|| e.key===',') {
                      e.preventDefault();
                      const value = inputValue.trim();
                      if (value) {
                        const existingTags = formData.tags.split(',').map(t => t.trim()).filter(t => t);
                        const updatedTags = [...existingTags, value];
                        setFormData(prev => ({ ...prev, tags: updatedTags.join(', ') }));
                       setInputValue('');
                      }
                    }
                  }}
                  className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none"
                  placeholder="Type a tag and press Enter or comma"
                />
              </div>
            </div>

  )
}

export default TagAddBox