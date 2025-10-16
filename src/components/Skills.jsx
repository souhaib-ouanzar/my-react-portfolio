import React from 'react'
import { aboutItems } from '../constent/data'

const Skills = () => {
  return (
    <div className='mt-11 space-y-8'>
      <div>
        <h3 className='text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent mb-3'>Skills</h3>
        <p className='text-gray-600 dark:text-gray-300 text-lg'>
          Here are some of the frameworks, libraries, tools, and technologies I work with.
          This list is always evolving as I continue to learn and expand my knowledge in AI, data analysis, and web development.
        </p>
      </div>

      {/* Wrapper */}
      <div className='flex gap-3.5 flex-wrap mt-8'>
        {aboutItems.map((item, index) => (
          <div 
            key={index} 
            className='flex gap-2 items-center px-4 py-2.5 rounded-lg border border-purple-500/30 dark:border-purple-500/40 bg-gradient-to-br from-purple-500/5 to-blue-500/5 dark:from-purple-500/15 dark:to-blue-500/15 hover:border-purple-500/60 dark:hover:border-purple-500/70 hover:bg-gradient-to-br hover:from-purple-500/15 hover:to-blue-500/15 dark:hover:from-purple-500/25 dark:hover:to-blue-500/25 transition-all duration-300 backdrop-blur-sm'
          >
            {/*icon*/}
            <span className='size-6 flex items-center justify-center dark:invert'>
              <img src={item.icon} alt={item.label} width={24} height={24}/>
            </span>
            <p className='text-gray-700 dark:text-gray-200 font-medium'>{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Skills