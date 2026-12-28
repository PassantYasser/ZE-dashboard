'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'
import Calculation_criteria from './Calculation_criteria'
import Providing_home_services from './Providing_home_services'
import Instant_Fee_Simulator_Calculator from './Instant_Fee_Simulator_Calculator'

function Home_Delivery_FeesPage() {
  const {t} = useTranslation()
  return (
    <>
      <header>
        <h1>{t('Home delivery fees and coverage area')}</h1>
        <h5 className='text-sm font-normal'>
          <span className='text-[#4B5565]'>{t('Pricing Structure for External Services: Distance-Based Calculation')}</span> {' '}
          <span className='text-primary'>لـ فرع برج المملكة الرئيسي</span>
        </h5>
      </header>

      <main className='my-4'>
        <div className='grid grid-cols-2 gap-4 '>
          <Calculation_criteria />
          <Providing_home_services />
        </div>
        <Instant_Fee_Simulator_Calculator />

        <div className='flex gap-2'>
          <p className='border border-primary text-sm bg-[#FDF7E8] text-primary w-full h-14 rounded-3px flex items-center px-4 my-4 '>
            {t('Home service requests are available to customers only on active days and within the delivery time slots specified below.')}
          </p>

          <p className='border border-[#5978DD] text-sm bg-[#ECF1FF] text-[#5978DD] w-full h-14 rounded-3px flex items-center px-4 my-4 '>
            {t('Aligning in-home service days with salon operating hours')}
          </p>
        </div>

        <button className='bg-primary text-white w-[30%] h-14 rounded-3px my-4 cursor-pointer'>
          {t('Save delivery settings and fees')}
        </button>

      </main>
      
    </>
  )
}

export default Home_Delivery_FeesPage