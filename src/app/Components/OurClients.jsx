"use client"

import React from 'react'
import ClientDiv from './ClientDiv'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/autoplay'
import { Autoplay } from 'swiper/modules'

function OurClients() {

  let clients = [
    "https://elmarinaforsupplies.com/wp-content/uploads/2021/05/8.png",
    "https://elmarinaforsupplies.com/wp-content/uploads/2021/05/7.png",
    "https://elmarinaforsupplies.com/wp-content/uploads/2022/12/index.jpg",
    "https://elmarinaforsupplies.com/wp-content/uploads/2021/05/3.png",
    "https://elmarinaforsupplies.com/wp-content/uploads/2021/05/2.png",
    "https://elmarinaforsupplies.com/wp-content/uploads/2021/05/10.png",

  ]

  return (
    <>

    <h1 className='text-3xl text-center md:text-start md:text-5xl font-bold px-20 my-20' id='ourClients'>اهم عملائنا</h1>
      <div className='px-8 md:px-20 flex ' >

        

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
                <ClientDiv img={item} />
              </SwiperSlide>
              

            ))
          }
        </Swiper>
      </div>
    </>
  )
}

export default OurClients