import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const Footer = () => {
  return (
    <footer className="bg-white">
      <div className="max-w-screen-xl mx-auto px-4 w-full py-10 md:py-16">
        <div className="grid md:grid-cols-3 gap-7 px-10">
          <div>
            <Link href="/" className="  block">
              <Image src="/Mamira.png" width={80} height={28} alt="logo" className='-mt-5' />
            </Link>
            <p className="text-[#968c83] hover:text-[#d6d2c4]">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quasi
              ipsa nobis illum labore esse culpa debitis cumque, ex cupiditate
              laborum, delectus officia quo quae placeat obcaecati aspernatur
              numquam reprehenderit tenetur?
            </p>
          </div>

          <div>
            <div className="flex gap-20">
              <div className="flex-1 md:flex-none">
                <h4 className="mb-8 text-xl font-semibold text-[#968c83]">Links</h4>
                <ul className="list-item space-y-5 text-[#d6d2c4] font-semibold">
                  <li className='hover:text-[#968c83] '><Link href="/">Home</Link></li>
                  <li className='hover:text-[#968c83] '><Link href="/about">About Us</Link></li>
                  <li className='hover:text-[#968c83] '><Link href="/room">Room</Link></li>
                  <li className='hover:text-[#968c83] '><Link href="/contac">Contact Us</Link></li>
                </ul>
              </div>

              <div className="flex-1 md:flex-none">
                <h4 className="mb-8 text-xl font-semibold text-[#968c83]">Legal</h4>
                <ul className="list-item space-y-5 text-[#d6d2c4] font-semibold ">
                  <li className='hover:text-[#968c83] '><Link href="#">Legal</Link></li>
                  <li className='hover:text-[#968c83] ' ><Link href="#">Term & Condition</Link></li>
                  <li className='hover:text-[#968c83] '><Link href="#">Payment method</Link></li>
                  <li className='hover:text-[#968c83] '><Link href="#">Privacy policy</Link></li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-8 text-xl font-semibold text-[#968c83]">Newsletter</h4>
            <p className="text-[#968c83]">
              Lorem ipsum dolor sit amet consectetur adipisicing.
            </p>
            <form action="" className="mt-5">
              <div className="mb-5">
                <input
                  type="text"
                  name="email"
                  className="w-full p-3 rounded-sm bg-[#d6d2c4] text-[#968c83] shadow-lg"
                  placeholder="Jhondjo@gmail.com"
                />
              </div>
              <button className="bg-[#968c83] p-3 font-bold text-[#d6d2c4] w-full text-center rounded-sm hover:bg-[#d6d2c4] hover:text-[#968c83] shadow-lg">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 border-t border-[#968c83] py-8 text-center text-base text-[#968c83]">
        &copy; Copyright 2025 | Mamira Bakery | All Right Reserved
      </div>
    </footer>
  )
}

export default Footer
