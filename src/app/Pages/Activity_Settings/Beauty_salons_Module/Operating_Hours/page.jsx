'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'
import Time_and_Day from './Time_and_Day'

function Operating_HoursPage() {
  const {t} = useTranslation()
  return (
    <>
      <header className='flex flex-col gap-4'>
        <div className='flex flex-col gap-px'>
          <h1 className='text-[#364152] text-base font-medium'>{t('Operating Hours and Duty Rosters')}</h1>
          <h4 className='text-sm font-normal'>
            <span className='text-[#4B5565]'>{t('Preparing a work schedule')}</span>
            <span className='text-primary'> لـ فرع برج المملكة الرئيسي</span>
          </h4>
        </div>

        

        <Time_and_Day />
      </header>
      
    </>
  )
}

export default Operating_HoursPage