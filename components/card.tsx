import Image from "next/image"
import Link from "next/link"
import { IoPeopleOutline } from "react-icons/io5"

const card = () => {
  return (
    <div className="bg-white shadow-lg rounded-xl transition duration-100 hover:shadow-sm ">
        <div className="h-[260px] w-100 rounded-t-sm relative">
            <Image src="/Baker4jpg.jpg" width={400} height={287} alt="room image" className="w-full h-full object-cover rounded-t-sm" />
        </div>
        <div className="p-8">
          <h4 className="text-2xl font-medium">
            <Link href="#" className="hover:text-gray-800 transition duration-150">Mamira Bakery </Link>
          </h4>
          <h4 className="text-2xl mb-7">
            <span className="font-semibold text-green-">R60.00-21.000</span>
            <span className="text-gray-400 text-sm">/pic</span>
          </h4>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <IoPeopleOutline/>
              <span>20 pic</span>
            </div>
            <Link href="#" className="px-6 py-2.5 md:px-10 md:py-3 font-semibold text-white bg-[#968c83] rounded-4xl hover:bg-[#d6d2c4] hover:text-[#968c83]nn transition duration-150 ">Buy Now</Link>
          </div>
        </div>
    </div>
  )
}

export default card
