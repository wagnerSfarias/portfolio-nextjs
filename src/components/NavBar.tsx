const Navbar = () => {
  
  return (
    <nav className="fixed top-0 flex justify-between items-center h-14 w-full z-50 px-5 py-3 sm:items-start md:h-36 bg-[#111]">
      <span className="text-primary font-bold text-lg md:text-xl">{"</>"} Wagner</span>
      <ul className="flex gap-4 justify-center font-inconsolata font-semibold text-lg md:flex-col md:text-xl text-white">
        <li className="hover:text-primary hover:scale-110 transition-all duration-200"><a href="#home">Home</a></li>
        <li className="hover:text-primary hover:scale-110 transition-all duration-200"><a href="#about">Sobre</a></li>
        <li className="hover:text-primary hover:scale-110 transition-all duration-200"><a href="#projects">Projetos</a></li>
      </ul>
    </nav>
  )
}
export default Navbar;