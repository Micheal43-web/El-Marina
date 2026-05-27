import React from 'react'

function AboutCard({icon , title , desc}) {
  return (
    <>
      <div className='p-5 border flex flex-col gap-3 rounded-3xl '>
        <span>{icon}</span>
        <span className='font-bold'>{title}</span>
        <span className=' max-w-80'>{desc}</span>
      </div>
    </>
  )
}

export default AboutCard