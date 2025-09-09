import Link from "next/link";
import Image from "next/image";
import { arrayPorto } from "@/data/portofolio";

type Prop = {
    params:Promise<{
        id: string
    }>
}

export default async function ProjectDetail(prop: Prop) {
  const { id } = await prop.params;
  const porto = arrayPorto.find((p) => p.id === parseInt(id));

  if (!porto) return <div className="p-6">Project not found</div>;

  return (
    <div className="container mx-auto p-4 mt-10">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-5xl lg:px-8">
        <Link href="/portofolio" className="inline-block mb-6 text-[#968c83] hover:underline">
          ← Back to Portfolio
        </Link>

      
        
        <p className="font-semibold text-sm text-[#968c83]">{porto.category}</p>
        <h1 className="text-2xl text-[#968c83] font-bold mb-2">{porto.name}</h1>
        <p className="mb-4 text-gray-700">{porto.description}</p>

      <Link href="#" className=" py-2.5 md:px-10 md:py-3 font-semibold text-white 
               bg-[#968c83] rounded-4xl hover:bg-[#d6d2c4] transition duration-150 
               ml-[34rem]  ">BUY NOW</Link>        

        <Image
          alt={porto.name}
          src={`/${porto.image}`}
          width={700}
          height={420}
          className="rounded-lg mt-10"
          unoptimized
        />
        
      </div>
    </div>
  );
}
