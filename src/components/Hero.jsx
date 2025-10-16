import { heroItems, heroBtns } from '../constent/data';

const Hero = () => {
  return (
    <section className='mt-28' id="#">
      <div className='container'>
        <div className='grid gap-14 md:grid-cols-2 md:items-center'> 
          <div>
            <p className='text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent mb-3'>Hi, I'm Souhaib Ouanzar</p>
            <h1 className='text-3xl my-4'>AI & Data Science Student | Problem Solver</h1>
            <p>Curious and passionate about Artificial Intelligence, Data Science, and modern web technologies. I enjoy turning data into insights and ideas into intelligent solutions.</p>
          </div>
          
          <div>
            <div className='w-72 h-72 rounded-full overflow-hidden mx-auto lg:mx-0'>
              <img 
                src="/images/hero.jpg" 
                alt="hero image" 
                width={280}
                height={280}
                className='w-full h-full object-cover'
              />
            </div>
          </div>
        </div>
        
        {/* Wrapper */}
        <div className='grid sm:grid-cols-2 md:grid-cols-3 items-center gap-5 md:divide-x divide-zinc-200 mt-5 dark:divide-zinc-900'>
          {heroItems.map((item, index) => (
            <div key={index} className='flex gap-2 items-start'>
              <span className='size-10 flex bg-zinc-100 items-center justify-center rounded-xl border border-zinc-100 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-900'>
                <item.icon size={26}/>
              </span>
              <div className='space-y-1'>
                <h2 className='text-lg'>{item.subtitle}</h2>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Hero btns */}
        <div className='flex flex-col gap-4 mt-8 sm:flex-row'>
          {heroBtns.map((item) => (
            <button 
              className='btn border-zinc-200 dark:border-zinc-900 relative overflow-hidden before:absolute before:top-0 before:left-0 before:right-0 before:bottom-0 before:bg-blue-600 before:-z-10 before:scale-y-0 hover:before:scale-y-100 before:transition-transform before:origin-top hover:text-zinc-100' 
              key={item.id}
            >
              <span>
                <item.icon/>
              </span>
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero