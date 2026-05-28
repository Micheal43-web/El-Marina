
import React from 'react'
import AboutCard from './AboutCard'
import { AirVent, WavesVertical, Wrench } from 'lucide-react'

function AboutSec() {
  return (
    <>
      <div id='about' className='flex flex-col gap-10 lg:flex-row justify-between px-8 md:px-20 mt-30'>
        <div className='flex flex-col items-center md:items-start gap-10'>
          <h1 className='text-4xl md:text-5xl font-bold '>About Us</h1>
          <span className='text-zinc-600 text-xl text-center md:text-start max-w-100'>
            شركة المارينا للتوريدات المتخصصة في توريدات مكافحة الحريق، طلمبات وصناديق حريق، أنظمة الحريق، الغلايات البخار، غلايات الزيت، المبادل الحراري والتكييف المركزي. نخدم الشركات، المصانع، البنوك والقرى السياحية.
          </span>
          <button className='px-10  py-3 text-white rounded-full cursor-pointer hover:-translate-y-1 transition-all  bg-blue-600'>
            تواصل معنا
          </button>

        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-10'>
          <AboutCard icon={<Wrench />} title={"مكافحة حريق توريد وتركيب وصيانة"} desc={"خدمات متكاملة لأنظمة مكافحة الحريق تشمل التصميم، التوريد، والتركيب وصيانة شبكات الإطفاء (مياه، غاز FM200، ثاني أكسيد الكربون، رغوة)"}/>
          <AboutCard icon={<AirVent />} title={"التكيف المركزى وتركيب الشبكات"} desc={"التكييف المركزي هو منظومة تبريد وتدفئة متكاملة توفر توزيعاً متساوياً للهواء في المساحات الواسعة كالمباني التجارية والمنازل الكبيرة،"} />
          <AboutCard icon={<WavesVertical />} title={"غلايات البخار والزيت والمبادلات الحراريه"} desc={"غلايات البخار والزيت والمبادلات الحرارية ركائز أساسية في العمليات الصناعية، حيث تعمل على إنتاج الطاقة الحرارية ونقلها. غلايات البخار"}/>
          <AboutCard icon={<WavesVertical />} title={"غلايات البخار والزيت والمبادلات الحراريه"} desc={"غلايات البخار والزيت والمبادلات الحرارية ركائز أساسية في العمليات الصناعية، حيث تعمل على إنتاج الطاقة الحرارية ونقلها. غلايات البخار"}/>
        </div>
      </div>
    </>
  )
}

export default AboutSec