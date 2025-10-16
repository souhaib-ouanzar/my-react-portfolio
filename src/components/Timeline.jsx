import React from 'react'
import { timelineItems } from '../constent/data'

function Timeline() {
  return (
    <div className='mt-11 space-y-8'>
      <div>
        <h3 className='text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent mb-3'>Education</h3>
        <p className='text-gray-600 dark:text-gray-300 text-lg'>Here is my educational background and the institutions I've attended.</p>
      </div>

      <div className='space-y-10 border-l border-purple-500/30 dark:border-purple-500/40'>
        {timelineItems.map((item) => (
          <div key={item.id} className='space-y-4 pl-7 relative'>
            <div className='absolute -left-2.5 top-1.5 bg-gradient-to-r from-purple-600/40 to-blue-600/40 size-5 rounded-full flex items-center justify-center animate-pulse'>
              <span className='size-2.5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full block'/>
            </div>
            <h3 className='text-xl font-bold text-gray-800 dark:text-white'>{item.title}</h3>
            <div className='flex flex-wrap items-center gap-4 divide-x divide-purple-500/30 dark:divide-purple-500/40'>
              {item.list.map((label, index) => (
                <p key={index} className='pr-3.5 text-gray-700 dark:text-gray-300'>{label}</p>
              ))}
            </div>
            <p className='text-sm text-gray-600 dark:text-gray-400 font-medium'>{item.time}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Timeline