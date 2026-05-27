"use client"

import React from 'react'

import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/autoplay'
import { Autoplay } from 'swiper/modules'
import PartnerDiv from './PartnerDiv'

function OurPartners() {

  let clients = [
    "https://elmarinaforsupplies.com/wp-content/uploads/2022/12/index3.jpg",
    "https://elmarinaforsupplies.com/wp-content/uploads/2022/12/index2-1024x297.jpg",
    "https://elmarinaforsupplies.com/wp-content/uploads/2022/12/index-1.jpg",
    "https://elmarinaforsupplies.com/wp-content/uploads/2021/05/5.png",
    "https://elmarinaforsupplies.com/wp-content/uploads/2021/05/4.png",
    "https://elmarinaforsupplies.com/wp-content/uploads/2021/05/1-1.png",
    "https://elmarinaforsupplies.com/wp-content/uploads/2021/05/9.png",
    "https://elmarinaforsupplies.com/wp-content/uploads/2021/05/6.png",
    "https://elmarinaforsupplies.com/wp-content/uploads/2022/12/%D9%82%D9%82.jpg",
    "https://elmarinaforsupplies.com/wp-content/uploads/2022/12/index44.jpg",
    "https://elmarinaforsupplies.com/wp-content/uploads/2022/12/index4.jpg",

  ]

  return (
    <>

    <h1 className='text-3xl text-center md:text-start md:text-5xl font-bold px-20 my-20'>شركاؤنا</h1>
      <div className='px-8 md:px-20  gap-10 '>

        

        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          breakpoints={{
                320: {
                  slidesPerView: 1,
                },

                768: {
                  slidesPerView: 2,
                },

                1280: {
                  slidesPerView: 3,
                },
              }}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
        >
          {
            clients.map((item,index) => (
              <SwiperSlide key={index}>
                <PartnerDiv img={item} />
              </SwiperSlide>
              

            ))
          }
        </Swiper>
      </div>
    </>
  )
}

export default OurPartners