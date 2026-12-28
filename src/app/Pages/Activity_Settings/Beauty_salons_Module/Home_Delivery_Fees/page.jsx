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
      </main>
      
    </>
  )
}

export default Home_Delivery_FeesPage