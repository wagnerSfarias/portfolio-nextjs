import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {

    return (
        <footer className="flex flex-col items-center gap-2 pb-5 sm:pb-5">
            <p className="font-inter text-center text-sm md:text-base">Todos os direitos reservados &copy; {new Date().getFullYear()} • Desenvolvido por <label className="text-primary">Wagner Silva</label></p>
            <ul className="flex gap-5 text-base sm:text-lg md:text-xl">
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
        </footer>
    )
}
export default Footer;