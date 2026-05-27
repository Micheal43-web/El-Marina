import React from 'react'

function ProjectCard({img}) {
  return (
    <>
      <div className='p-2 bg-zinc-800 rounded-3xl'>
        <img src={img} className='rounded-2xl'/>
      </div>
    </>
  )
}

export default ProjectCard