import Hero  from "@/components/navbar/hero";
import Main from "@/components/main";

export default function Home() {
  return (
   <div>
    <Hero />
    <div className="mt-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold uppercase text-[#968c83]"> BUYS NOW !</h1>
        <p className="py-3 text-[#968c83]">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus, saepe?
        </p>
      </div>
      <Main/>
    </div>
   </div>
  );
}
