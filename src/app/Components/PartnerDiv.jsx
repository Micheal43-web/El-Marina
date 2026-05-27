import React from 'react'

function PartnerDiv({img}) {
  return (
    <>
      <div className='p-2 bg-none rounded-3xl'>
        <img src={img} className='rounded-2xl h-50 w-full'/>
      </div>
    </>
  )
}

export default PartnerDiv