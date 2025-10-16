import React from 'react'
import Skills from './Skills'
import Timeline from './Timeline'

const About = () => {
  return (
  <section className='pt-20 md:pt-28' id='about'>
    <div className='container mx-auto px-4'>
        {/* Title */}
        <div className='text-center mb-12'>
            <h2 className='text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent'>
                About Me
            </h2>
            <p className='text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto'>
                I'm an AI and Data Science student with a strong interest in software engineering and full stack development.
                I love exploring how technology and machine learning can solve real-world problems.
                On this page, you can learn more about my skills, projects, and academic journey.
            </p>
        </div>
        {/* Wrapper */}
        <div className='border mt-8 px-8 py-6 rounded-lg border-purple-500/30 dark:border-purple-500/20 bg-gradient-to-br from-purple-500/5 to-blue-500/5 dark:from-purple-900/10 dark:to-blue-900/10 backdrop-blur-sm'>
            <Skills />
            <Timeline />
        </div>
    </div>
  </section>
  )
}

export default About