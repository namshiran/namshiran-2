'use client'

import Link from 'next/link'
import { useContext } from 'react'
import { CustomizerContext } from '@/app/context/CustomizerContext'

const FullLogo = () => {
  const { isLanguage } = useContext(CustomizerContext)
  
  return (
    <Link href={'/'} className='flex items-center'>
      <span className='text-2xl font-bold text-dark dark:text-white'>
        {isLanguage === 'fa' ? 'نمشیران' : 'Namshiran'}
      </span>
    </Link>
  )
}

export default FullLogo
