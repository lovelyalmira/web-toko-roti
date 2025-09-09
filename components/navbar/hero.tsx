import Image from 'next/image'
import Link from 'next/link'

const Hero = () => {
  return (
    <div className="relative h-screen text-white overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/hero.png"
          alt="heroimg"
          fill
          className="object-cover object-center"
        />
        

        <div className="relative mt-22 flex flex-col justify-center items-start h-full text-left px-10">
          <h1 className="text-7xl font-extrabold items-left leading-tight mb-3 text-[#968c83] capitalize text-shadow-sm">
            MAMIRA
          </h1>
          <h1 className="text-7xl font-extrabold leading-tight items-left -mt-9 mb-3 text-[#d6d2c4] capitalize text-shadow-sm">
            BAKERY
          </h1>
          <p className="text-xl text-[#d6d2c4] text-shadow mb-8 max-w-3xl mt-10">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Rerum
            velit, nam iusto cupiditate numquam rem laboriosam <span className='text-[#968c83]'> repudiandae
            beatae minus error. Veniam distinctio atque debitis rerum enim,
            earum nulla aliquid !</span>
          </p>
          <div className="flex gap-5">
            <Link
              href="/room"
              className="bg-[#968c83] text-white hover:text-[#968c83] text-shadow-sm hover:bg-[#d6d2c4] py-2.5 px-6 md:px-10 text-lg font-semibold rounded-3xl hover:scale-105 hover:shadow-lg transition ml-130 mt-20"
            >
                BUY NOW
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
