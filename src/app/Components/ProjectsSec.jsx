"use client"

import { ArrowLeft } from 'lucide-react'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/autoplay'
import { Autoplay } from 'swiper/modules'
import ProjectCard from './ProjectCard'

function ProjectsSec() {

  let projects = [
    "https://scontent.fcai19-5.fna.fbcdn.net/v/t39.30808-6/682771060_1576842027779735_4088334665943735540_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_ohc=EP8aYNCjCsIQ7kNvwEydKcW&_nc_oc=AdpehgQ6ZXHiFF4XAP7xYklRpT6mu1rH0hjECkEK12ltVbhfrqfQaFdJDan17q7Bhgc&_nc_zt=23&_nc_ht=scontent.fcai19-5.fna&_nc_gid=ar9VNrChWGFyKQVILswrPA&_nc_ss=7a289&oh=00_Af5fHDL5M0lASS-hVATEsE8w0qBHLGEfbazIQ2vzovu5tQ&oe=6A1C95F1",
    "https://scontent.fcai19-5.fna.fbcdn.net/v/t39.30808-6/539309927_1359197032877570_2703283118583779314_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=86c6b0&_nc_eui2=AeHb_NBq6ZB4xWHlDr0k6A8B_AG70IX8AFT8AbvQhfwAVD3D8vvs_3xI93pxhL9jbSgu3Ne4kEwPOq4w8sQ6OjsV&_nc_ohc=agoykwbL_IAQ7kNvwHm53oM&_nc_oc=Ado2KKzaWL4niebYoNp4w6XLMMYLE6VC1VTfXEHAkSMJ4ytOR__lVNxerJd2yfR8py4&_nc_zt=23&_nc_ht=scontent.fcai19-5.fna&_nc_gid=zFC1DWLG-SMuPgAfTZWk4g&_nc_ss=7a2a8&oh=00_Af6_ymvIiQC_gDmv5Q1bNBM9uJtR9ZbUZ1aud1xVvermTg&oe=6A1C96D6",
    "https://scontent.fcai19-5.fna.fbcdn.net/v/t39.30808-6/541225268_1359193049544635_3327029280997382289_n.jpg?stp=dst-jpg_s590x590_tt6&_nc_cat=109&ccb=1-7&_nc_sid=833d8c&_nc_ohc=1ECnOVfQMRwQ7kNvwF5SeH5&_nc_oc=Adptw_DCfMXnrcCNVgvPKgLbZBPXnCv_rXm_rvzRolGvzbmjdtFnvVPUj7eheAkg9w8&_nc_zt=23&_nc_ht=scontent.fcai19-5.fna&_nc_gid=xNuIGYPziIh7I0-HiXkGrw&_nc_ss=7a289&oh=00_Af5NyKU6ZbD1zYAJP9wEklU3PpTagpqQDKRFEJFU1-gVdw&oe=6A1C80B2",
    "https://scontent.fcai19-5.fna.fbcdn.net/v/t39.30808-6/672683255_1571440248319913_7539089033838741738_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGFD544NDHjcAes0So1V2ZRYX9uDwhH8yFhf24PCEfzIfkS32Anz2GgIdJTboSy8izB-_pkGQLNSpyOCbZLSucw&_nc_ohc=1Gk5tM3WBt0Q7kNvwFqtVLo&_nc_oc=Adq5Xhn3tH1AxoaYaQNi0EXRoW_ZN5fsZCig0R0zTZApZZ4sXvXusV6viuqZWUmrkLE&_nc_zt=23&_nc_ht=scontent.fcai19-5.fna&_nc_gid=cWqj9QF0A2wG3nBBILMyHw&_nc_ss=7a2a8&oh=00_Af6PbTFst4syF-63vplKQVJnYqfRjjgNQmojbCNcdd5qnQ&oe=6A1C9B97",
    "https://scontent.fcai19-5.fna.fbcdn.net/v/t39.30808-6/642822154_1526020302861908_7636680340292523535_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=cc71e4&_nc_eui2=AeECNclOaKU_i9ok4PZTaHAJFATXDUXTGsIUBNcNRdMawv_a8SWA1CKpnIVJpmMtWqzlC9XC7clXdfVqdXVltzPe&_nc_ohc=bGx4W_TKyGEQ7kNvwGslOqN&_nc_oc=AdpFnggJObhnk9hi4nULixcMoRu2sJKChbVbo88zBw2fjkPEQWQXd3Q5SFbO1_FDWKo&_nc_zt=23&_nc_ht=scontent.fcai19-5.fna&_nc_gid=aNK0HwV41kEAedXAWAXlYw&_nc_ss=7a2a8&oh=00_Af72jfBkh_0-H4cIfh7AZGGgn51Uxl8xvuTVfRR4-5x5qA&oe=6A1C91F1"
  ]



  return (
    <>
      <div className='bg-[#090909] flex flex-col px-8 md:px-20 py-15 mt-20 ' id='ourProjects'>
        <div className='flex flex-col md:flex-row items-center justify-between mb-10'>
          <h1 className='font-bold text-3xl md:text-5xl text-center md:text-start text-white'>اهم اعمالنا / منتجاتنا</h1>
          <span className='text-zinc-300 flex items-center gap-3 hover:gap-5 transition-all cursor-pointer'>
            اخرى <ArrowLeft size={17} />
          </span>
        </div>

        {
          <div>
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

              {projects.map((item, index) => (
                <SwiperSlide key={index}>
                  <ProjectCard img={item} />
                </SwiperSlide>
              ))}

            </Swiper>
          </div>
        }


      </div>
    </>
  )
}

export default ProjectsSec