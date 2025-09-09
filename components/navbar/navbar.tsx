"use client"
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Navlink from "@/components/navbar/navlink"

const Navbar = () => {
  return (
    <div className='bg-white shadow-md fixed w-full top-0 z-50'>
      <div className='container mx-auto flex items-center justify-between px-4 sm:px-4 py-4 mr'>
        {/* Logo Section */}
        <div className='ml-40 gap-15 flex items-center'>
          <Link href="/">
          <Image src="/Mamira.png" width={90} height={28} priority alt={''} />
          </Link>
          <Navlink/>
        </div>
      </div>
    </div>
  )
}

export default Navbar