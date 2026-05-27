import React from 'react'
import CountUp from '@/components/CountUp'


function Stats() {
  return (
    <>
      <div className='px-20 py-10 mt-15 flex gap-3 md:gap-10 justify-center md:justify-evenly bg-[#fafafa]'>
        <div className='flex items-center gap-1'>
          <span className='text-zinc-600 text-lg md:text-xl'>سنين  <br />خبرة</span>
          <span className='text-[#090909] text-2xl md:text-3xl lg:text-5xl font-bold'>
          +<CountUp
            from={0}
            to={10}
            separator=","
            direction="up"
            duration={2}
            className="count-up-text"
            delay={0}
          />
          </span>

        </div>
        <div className='flex items-center gap-1'>
          <span className='text-zinc-600 text-lg md:text-xl'>عميل</span>
          <span className='text-[#090909] text-2xl md:text-3xl lg:text-5xl font-bold'>
            +<CountUp
            from={0}
            to={2000}
            separator=","
            direction="up"
            duration={2}
            className="count-up-text"
            delay={0}
          />
          </span>

        </div>
        <div className='flex items-center gap-1'>
          <span className='text-zinc-600 text-lg md:text-xl'>منتج</span>
          <span className='text-[#090909] text-2xl md:text-3xl lg:text-5xl font-bold'>
            +<CountUp
            from={0}
            to={500}
            separator=","
            direction="up"
            duration={2}
            className="count-up-text"
            delay={0}
          />
          </span>

        </div>
      </div>
    </>
  )
}

export default Stats