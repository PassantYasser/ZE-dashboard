import React from 'react'
import { useTranslation } from 'react-i18next'

function Content() {
  const {t} = useTranslation()

  return (
    <>
      <main className='mt-4'>
        <section className='bg-[#EDEDED] py-3 px-4 rounded-3px flex flex-col gap-2'>

          <div className='flex justify-between'>
            <p className='flex gap-1 '>
              <span className='flex items-center'><img src="/images/icons/tag.svg" alt="" className='w-5 h-5' /></span>
              <span className='text-[#364152] text-lg font-medium'>{t('Golden Business Package')}</span>
            </p>
            <p className='w-fit px-2 py-1 border border-[#34C759] bg-[#E8FFEE] text-[#34C759] text-xs font-normal rounded-full transition-transform duration-150 hover:scale-105'>
              {t('active')}
            </p>
          </div>
          
          <div className='flex justify-between'>
            <h1 className='text-[#171202] text-base font-normal'>{t('Branch consumption')} : </h1>
            <p className='text-primary text-base font-normal'>
              <span>2</span> {" "} <span>{t('from')}</span> {" "}
              <span>5</span> {" "} <span>{t('branches')}</span>
            </p>
          </div>

          <div className='flex justify-between'>
            <h1 className='text-[#171202] text-base font-normal'>{t('Staff capacity')} : </h1>
            <p className='text-primary text-base font-normal'>
              <span>2</span> {" "} <span>{t('from')}</span> {" "}
              <span>5</span> {" "} <span>{t('employees')}</span>
            </p>
          </div>

          <h3 className='text-[#697586] text-base font-normal'>
            <span>{t('Renewed on')}</span>
            <span>11/2/2202</span>
          </h3>


        </section>
      </main>
      
    </>
  )
}

export default Content