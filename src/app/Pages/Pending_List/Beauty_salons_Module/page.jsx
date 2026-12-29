'use client'
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React, { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import TitleOfService from './TitleOfService'
import Cards from './Cards'
import { useDispatch, useSelector } from 'react-redux'
import { getWalkQueueThunk } from '@/redux/slice/Pending_List/Pending_ListSlice'

function Beauty_salons_ModulePage() {
  const dispatch = useDispatch()
  const {getWalkQueue} = useSelector((state)=>state.PendingList)
  useEffect(()=>{
    dispatch(getWalkQueueThunk())
  },[dispatch])
  
  console.log('getWalkQueue' , getWalkQueue);
  return (
    <MainLayout>
      <MotionConfig reducedMotion="user">
        <TitleOfService />
        <Cards getWalkQueue={getWalkQueue}/>
      </MotionConfig>
    </MainLayout>
  )
}

export default Beauty_salons_ModulePage
