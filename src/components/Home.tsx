import Profile from "../../public/assets/profile.jpeg";
import Image from "next/image";
import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";

const Home = () => {

    return (
        <section id="home" className="scroll-mt-14 md:scroll-mt-36 min-h-screen flex items-center justify-center">
            <div className="snap-start flex flex-col items-center gap-3">
                <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80">
                    <Image
                        src={Profile}
                        alt="foto de perfil"
                        fill
                        className="object-cover rounded-full"
                        sizes="(max-width: 640px) 128px, (max-width: 768px) 160px, 260px"
                        priority
                    />
                </div>
                <div className="flex flex-col items-center gap-1 w-full py-5">
                    <p className="text-primary font-inconsolata sm:text-lg font-semibold uppercase">Olá, meu nome é Wagner Silva</p>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl tracking-wider font-bold text-white">Desenvolvedor</h1>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-[linear-gradient(90deg,#32D29C_25.48%,#02D5F4_90.87%)] bg-clip-text text-transparent">Fullstack</h2>
                </div>

                <ul className="flex gap-5 text-2xl sm:text-3xl md:text-4xl mt-5">
                    <li className="hover:text-primary hover:scale-110 transition-all duration-200">
                        <a href="https://github.com/wagnerSfarias" target="_blank">
                            <FaGithub />
                        </a>
                    </li>
                    <li className="hover:text-primary hover:scale-110 transition-all duration-200">
                        <a href="mailto:wagner@universalhost.com.br">
                            <FaEnvelope />
                        </a>
                    </li>
                    <li className="hover:text-primary hover:scale-110 transition-all duration-200">
                        <a href="https://www.linkedin.com/in/wagner-silva-dev/" target="_blank">
                            <FaLinkedinIn />
                        </a>
                    </li>
                </ul>
            </div>
        </section>
    )
}

export default Home;