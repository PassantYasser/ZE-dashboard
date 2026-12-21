'use client'
import React from 'react'
import TotalIncome from './TotalIncome'
import Boxes from './Boxes'

function Reports_and_FinancialPage() {
  return (
    <div className='flex flex-col gap-4'>
      <TotalIncome />
      <Boxes />
      
    </div>
  )
}

export default Reports_and_FinancialPage