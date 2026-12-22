'use client'
import React from 'react'
import Image from './Image'
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import { useTranslation } from 'react-i18next'
import Form from './Form'
import Day_Time from './Day_Time'
import SwitchForm from './SwitchForm'

function Addpage() {
  const {t} = useTranslation()
  return (
    <MainLayout>
      
      <header className='flex flex-col gap-px'>
        <h1 className='text-[#364152] text-xl font-medium'>{t('Adding a new team member')}</h1>
        <h3 className='text-[#4B5565] text-lg font-normal'>{t('Register a hairstylist, barber, or beauty specialist for your salon')}</h3>
      </header>

      <div className='my-6 border border-[#E6E6E6] p-8 rounded-3px flex flex-col gap-4'>
        <Image/>
        <Form/>
        <Day_Time/>
        <SwitchForm/>
      </div>
      
    </MainLayout>
  )
}

export default Addpage