import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React from 'react'
import TitleOfServices from './TitleOfServices/page'
import BoxPage from './Box/page'

function Beauty_salonsPage() {
  return (
    <MainLayout>
      <div className='flex flex-col gap-4'>
        <TitleOfServices />
        <BoxPage/>
      </div>
      
    </MainLayout>
  )
}

export default Beauty_salonsPage