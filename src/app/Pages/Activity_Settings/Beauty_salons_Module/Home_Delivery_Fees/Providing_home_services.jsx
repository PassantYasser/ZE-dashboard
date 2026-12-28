'use client'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'

function Providing_home_services() {
  const { t } = useTranslation()

  return (
    <section className="flex flex-col gap-5 rounded-3px bg-white p-4 shadow-[0_0_4px_0_rgba(0,0,0,0.20)]">
      <h1 className="text-base font-medium text-[#364152]">
        {t('Providing home-based services')}
      </h1>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-sm text-[#5C5C5C]">{t('Maximum coverage distance')}</p>
          <label className="flex h-11 items-center rounded-3px border border-[#E3E8EF] px-3">
            <input
              type="text"
              className="w-10 bg-transparent text-sm text-[#364152] outline-none"
            />
          </label>
        </div>

        <div className="flex flex-col gap-1">
          <p className="text-sm text-[#5C5C5C]">{t('Minimum order')}</p>
          <label className="flex h-11 items-center rounded-3px border border-[#E3E8EF] px-3">
            <input
              type="text"
              className="w-12 bg-transparent text-sm text-[#364152] outline-none"
            />
          </label>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-[#5C5C5C]">{t('Free delivery limit (order value)')}</p>
          <p className="text-sm font-medium text-primary">
          3 كم
          </p>
        </div>
        <label className="flex h-11 items-center rounded-3px border border-[#E3E8EF] px-3">
          <input
            type="text"
            className="w-10 bg-transparent text-sm text-[#364152] outline-none"
          />
          
        </label>
        <p className="text-xs text-[#949494]">
          {t('Orders within this distance or less get free delivery.')}
        </p>
      </div>
    </section>
  )
}

export default Providing_home_services
