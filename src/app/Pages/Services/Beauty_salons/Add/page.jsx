import { Dialog } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'
import Content from './Content'

function AddPage({open , setOpen}) {
  const {t} =useTranslation()

  return (
    <>

      <Dialog
        open={open}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        PaperProps={{ className: "rerquest-dialog" }}
      >
        {/* Close Button */}
        <section className="px-6 mt-6 flex justify-end">
          <button
            onClick={() => { setOpen(false) }}
            className="border border-[#CDD5DF] w-12 h-12 rounded-[100px] flex justify-center items-center cursor-pointer transition-colors duration-200"
          >
            <img src="/images/icons/xx.svg" alt="" className="w-6 h-6" />
          </button>
        </section>

        {/*  */}
        <header className='px-6'>
          <h1 className='text-[#364152] text-xl font-medium'>{t('Adding a new service')}</h1>
          <h3 className='text-[#939393] text-base font-normal'>
            {t('Choose a service approved from the unified Zetem services directory.')}
          </h3>
        </header>

        <div className="border border-[#E3E8EF] my-4" />
        <div className='px-6 mb-6'>
          <Content />
          
        </div>
        


      </Dialog>
      
    </>
  )
}

export default AddPage