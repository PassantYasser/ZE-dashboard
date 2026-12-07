"use client"
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React from 'react'
import { useTranslation } from 'react-i18next'
import TitleOfRequestPage from './TitleOfRequest/page'
import Filter from './Filter'

function Beauty_salonsPage() {
  return (
    <MainLayout >
      <div className='flex flex-col gap-4'>
        <TitleOfRequestPage />
        <Filter />
      </div>
      


    </MainLayout>
  )
}

export default Beauty_salonsPage