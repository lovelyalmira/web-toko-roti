"use client"
import Link from 'next/link'
import { useState } from 'react'
import { IoClose, IoMenu } from 'react-icons/io5'
import clsx from 'clsx'

const Navlink = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Hamburger button */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-gray-700 focus:outline-none"
      >
        {!open ? <IoMenu className="size-8" /> : <IoClose className="size-8" />}
      </button>

      {/* Navbar menu */}
      <div
        className={clsx("w-full md:block md:w-auto", {
          hidden: !open,
        })}
      >
        <ul className="flex flex-col font-semibold text-sm uppercase p-4 mt-4 rounded-sm bg-gray-50 
                       md:flex-row md:items-center md:space-x-[60px] md:p-0 md:mt-0 md:border-0 md:bg-white">
          <li>
            <Link href="/" className="block py-2 px-3 text-[#968c83] hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0 hover:text-[#d6d2c4] transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="/portofolio" className="block py-2 px-3 text-[#968c83] hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0 hover:text-[#d6d2c4] transition">
              our product
            </Link>
          </li>
          <li>
            <Link href="/order" className="block py-2 px-3 text-[#968c83] hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0 hover:text-[#d6d2c4] transition">
              Your Order
            </Link>
          </li>
          <li>
            <Link href="/blog" className="block py-2 px-3 text-[#968c83] hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0 hover:text-[#d6d2c4] transition">
              Testimoni
            </Link>
          </li>
          <li>
            <Link href="/location" className="block py-2 px-3 text-[#968c83] hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0 hover:text-[#d6d2c4] transition">
              Location
            </Link>
          </li>
          <li>
            <Link href="/buy" className="block py-2 px-3 text-[#968c83] hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0 hover:text-[#d6d2c4] transition">
              How to Buy
            </Link>
          </li>
          <li>
            <Link href="/contact" className="block py-2 px-3 text-[#968c83] hover:bg-gray-100 rounded-sm md:hover:bg-transparent md:p-0 hover:text-[#d6d2c4] transition">
              Contact Us
            </Link>
          </li>

          {/* Button */}
          <li className="pt-2 md:pt-0">
            <Link href="/signin" className="py-2.5 px-6 bg-[#968c83] text-white hover:bg-[#d6d2c4] rounded-4xl hover:scale-105 hover:shadow-lg transition">
              Sign In
            </Link>
          </li>
        </ul>
      </div>
    </>
  )
}

export default Navlink
