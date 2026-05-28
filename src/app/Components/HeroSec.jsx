"use client"

import React from 'react'
import { motion } from 'framer-motion'


function HeroSec() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className='flex flex-col mt-20 px-8 md:px-20  justify-between'
      >

        <div className='flex flex-col gap-8 items-start'>
          <h1 className='text-6xl md:text-7xl font-black leading-tight'>
           El-Marina Company <span className='text-3xl text-nowrap'>For Supplies</span>
          </h1>

          <span className='text-3xl md:text-5xl font-bold leading-tight '>
            نبني مشاريع بمعايير هندسية حديثة وجودة تدوم لسنوات.
          </span>

          <p className='text-lg text-zinc-500 max-w-2xl leading-8'>
            نقدم حلول متكاملة في مجال المقاولات والتوريدات والتشطيبات
            باحترافية عالية، مع الالتزام الكامل بالجودة ومواعيد التسليم.
          </p>

          <motion.button
            initial={{ opacity: 0, y: 50 }}  
            animate={{ opacity: 1, y: 0 }}   
            transition={{ duration: 1, ease: "easeOut" }}
            className='px-10  py-3 text-white rounded-full cursor-pointer hover:-translate-y-1 transition-all  bg-blue-600'
          >
            تواصل معنا
          </motion.button>
          <div className="w-72 h-72 bg-blue-500/50 -z-100 blur-3xl rounded-full"></div>

        </div>

        <div className="absolute top-20 left-20 w-72 h-72 bg-red-300/50 -z-100 blur-3xl rounded-full"></div>
      </motion.div>
    </>
  )
}

export default HeroSec