"use client"

import { Mail, Phone } from 'lucide-react'
import React from 'react'

function ContactSec() {

  const copyLink = async () => {
    await navigator.clipboard.writeText("elmarina.group2000@gmail.com");
    alert("Email copied!");
  };


  return (
    <>
      <h1 className='text-3xl text-center md:text-start md:text-5xl font-bold px-8 md:px-20 my-20'>تواصل معنا</h1>
      <div className='flex flex-col xl:flex-row  items-center justify-between gap-5 px-5 md:px-20'>

        <div className='flex grow flex-col gap-5 flex-wrap'>
          <div className='py-18 px-5 grow border flex flex-col items-center gap-5 rounded-3xl'>
            <Phone size={40}/>
            <span className='text-xl'>78737702 012 20+</span>
          </div>

          <div className='py-18 px-5 border grow flex flex-col items-center gap-5 rounded-3xl'>
            <Mail size={40}/>
            <span onClick={() => copyLink()} className='text-lg md:text-xl text-blue-500 cursor-pointer'>elmarina.group2000@gmail.com</span>
          </div>
        </div>


        <div className='border-2 grow rounded-2xl overflow-hidden border-black'>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d340.49426713041083!2d31.338680011203607!3d30.063897006304856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583e6c188995ab%3A0x82025a617741c3ae!2z2K3Ys9mK2YYg2YHZh9mF2YnYjCDYp9mE2YXZhti32YLYqSDYp9mE2LPYp9iv2LPYqdiMINmF2K_ZitmG2Kkg2YbYtdix2Iwg2YXYrdin2YHYuNipINin2YTZgtin2YfYsdip4oCsIDQ0NTAzMzI!5e0!3m2!1sar!2seg!4v1779886962874!5m2!1sar!2seg" className='min-h-120 w-full' allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
    </>
  )
}

export default ContactSec