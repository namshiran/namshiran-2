'use client'

import Link from 'next/link'
import { useContext } from 'react'
import { CustomizerContext } from '@/app/context/CustomizerContext'

const Logo = () => {
  const { isLanguage } = useContext(CustomizerContext)
  
  return (
    <Link href={'/'} className='flex items-center justify-center'>
      <span className='text-xl font-bold text-dark dark:text-white'>
        {isLanguage === 'fa' ? 'ن' : 'N'}
      </span>
    </Link>
  )
}

export default Logo
