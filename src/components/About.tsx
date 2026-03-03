import { TechStack } from "./TechStack";

const About = () => {
    
    return (
        <section id="about" className="scroll-mt-14 md:scroll-mt-36 min-h-screen flex flex-col items-center justify-center gap-10 p-4">
            <p className="text-center w-4/5 sm:w-3/5 sm:text-lg font-inter text-[#878EA1] font-normal !leading-relaxed">
                Desenvolvedor FullStack especializado em criar soluções eficientes, modernas e focadas na experiência do usuário. Graduado em Análise e Desenvolvimento de Sistemas, tenho experiência no desenvolvimento de aplicações completas, do front-end ao back-end, sempre aplicando boas práticas, código limpo e arquiteturas bem estruturadas. Busco constantemente aprimorar minhas habilidades técnicas para entregar projetos que unem performance, usabilidade e qualidade.
            </p>
            <TechStack />
            <div className="h-[1px] w-4/5 bg-white/60" />
            <div className="flex w-full gap-1 sm:w-4/5 justify-around">
                <div className="flex flex-col items-center">
                    <span className="font-inter font-semibold text-2xl sm:text-2xl md:text-4xl">03</span>
                    <span className="font-inconsolata font-semibold text-lg text-center">Anos de Experiência</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="font-inter font-semibold text-2xl sm:text-2xl md:text-4xl">+12</span>
                    <span className="font-inconsolata font-semibold text-lg text-center">Projetos Concluídos</span>
                </div>
            </div>
        </section>
    )
}

export default About;
