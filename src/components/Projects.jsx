import { RiExternalLinkLine, RiGithubFill } from "@remixicon/react";
import { projectsItems } from "../constent/data";

const Projects = () => {
  return (
    <section className="py-20" id="projects">
      <div className="container mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 bg-zinc-100 to-blue-500 bg-clip-text text-transparent">
            Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore a selection of my projects — from AI and data science experiments to full stack applications that combine creativity and functionality.
          </p>
        </div>

        {/* DaisyUI Carousel */}
        <div className="carousel rounded-box w-full max-w-4xl mx-auto">
          {projectsItems.map((item) => (
            <div id={`slide${item.id}`} key={item.id} className="carousel-item w-full max-w-md mx-auto">
              <div className="card mx-auto" style={{ width: '320px', height: '400px' }}>
                {/* Image Container */}
                <div className="relative w-full h-48 overflow-hidden rounded-t-lg mb-4">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  {/* Overlay Buttons */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center gap-4 opacity-0 hover:opacity-100">
                    <a 
                      href={item.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white hover:text-black transition-colors duration-300"
                    >
                      <RiExternalLinkLine size={20} />
                    </a>
                    <a 
                      href="#" 
                      className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white hover:text-black transition-colors duration-300"
                    >
                      <RiGithubFill size={20} />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="px-4 pb-4 flex-1 flex flex-col justify-between">
                  {/* Title */}
                  <div>
                    <h3 className="heading text-xl font-bold mb-2 text-white">
                      {item.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-gray-200 text-sm mb-4 line-clamp-3">
                      {item.text}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {item.tags.slice(0, 3).map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 bg-gradient-to-r from-purple-500/30 to-blue-500/30 backdrop-blur-sm rounded-full text-xs text-purple-200 border border-purple-500/30"
                      >
                        {tag}
                      </span>
                    ))}
                    {item.tags.length > 3 && (
                      <span className="px-2 py-1 bg-gray-700 rounded-full text-xs text-gray-400">
                        +{item.tags.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Carousel Indicators */}
          <div className="flex justify-center w-full py-2 gap-2">
            {projectsItems.map((item) => (
              <a
                key={item.id}
                href={`#slide${item.id}`}
                className="btn btn-xs rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 border-none"
              >
                {item.id}
              </a>
            ))}
          </div>
        </div>

        {/* Carousel Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <a href="#slide1" className="btn btn-circle bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 border-none">
            ❮
          </a>
          <a href="#slide4" className="btn btn-circle bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 border-none">
            ❯
          </a>
        </div>
      </div>

      <style jsx>{`
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default Projects;