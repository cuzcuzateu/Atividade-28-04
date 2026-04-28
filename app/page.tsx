import Image from "next/image";
import logoSVG from "@/app/assets/icon.svg"
import airplanesvg from "@/app/assets/airplane.svg"
import Link from "next/link";
export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-stone-800">
      {/* Container Principal */}
      <section id="hero" className="mx-auto max-w-7xl px-6 lg:px-12 pt-8">
        
        {/* Navbar */}
        <nav className="flex items-center justify-between w-full mb-20">
          <Link href="/" className="flex items-center">
            <Image
              src={logoSVG}
              alt="AirPlanner Logo"
              className="w-12 h-12"
            />
          </Link>

          <div className="hidden md:flex items-center gap-10">
            <Link href="#preco" className="text-sm font-semibold hover:text-fuchsia-600 transition-colors">Preço</Link>
            <Link href="#sobre" className="text-sm font-semibold hover:text-fuchsia-600 transition-colors">Sobre</Link>
            <Link href="#blog" className="text-sm font-semibold hover:text-fuchsia-600 transition-colors">Blog</Link>
            <Link 
              href="#comecar" 
              className="bg-fuchsia-500 text-white px-8 py-2.5 rounded-full text-sm font-bold hover:bg-fuchsia-600 transition-all shadow-md shadow-fuchsia-200"
            >
              Começar
            </Link>
          </div>
        </nav>

        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight mb-6">
              Planeje sua viagem com o <br />
              <span className="text-fuchsia-500">AirPlanner.</span>
            </h1>
            
            <p className="text-lg text-stone-500 font-medium max-w-md mx-auto lg:mx-0 leading-relaxed">
              Nunca foi tão fácil planejar uma viagem. <br />
              Faça tudo de forma eficaz e sem dor de cabeça!
            </p>
          </div>

          
          <div className="flex-1 w-full flex justify-center">
            <Image
              src={airplanesvg}
              alt="Ilustração AirPlanner"
              className="w-full max-w-xl h-auto object-contain"
              priority
            />
          </div>
        </div>

        
        <div className="flex justify-center mt-12 lg:mt-0 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
           <Link 
              href="#servicos" 
              className="bg-fuchsia-500 text-white px-10 py-4 rounded-full text-md font-bold hover:bg-fuchsia-600 transition-all shadow-lg shadow-fuchsia-200"
            >
              Comece agora!
            </Link>
        </div>
      </section>
    </div>
  );
}
