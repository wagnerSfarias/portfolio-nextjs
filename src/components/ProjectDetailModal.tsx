import { useEffect } from "react";
import { TProject } from "./Project";
import { FiExternalLink, FiX } from "react-icons/fi";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";

interface ModalProps {
    project: TProject;
    onClose: () => void;
}

const ProjectDetailModal: React.FC<ModalProps> = ({ onClose, project }) => {

    useEffect(() => {
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = "unset";
        }
    }, [])

    return (

        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 sm:p-4">
            <div className="relative bg-zinc-900 rounded-2xl overflow-hidden max-w-screen-md w-full max-h-[80vh] flex flex-col">
                <button onClick={onClose}
                    className="absolute z-50 top-4 right-4 border-2 p-1 rounded-full text-white font-semibold text-2xl hover:text-primary hover:bg-white/20"
                >
                    <FiX strokeWidth={3} />
                </button>
                <div className="flex flex-col overflow-y-auto">
                    <div className="relative w-full min-h-52 h-80 opacity-90 flex-shrink-0">
                    <Image
                        src={project.filePath}
                        alt={project.title}
                        fill
                        className="object-cover object-top"
                        priority
                    />
                    <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-zinc-900 to-transparent pointer-events-none" />
                </div>
                <div className="p-6 space-y-4 flex flex-col justify-around">
                    <h2 className="text-2xl font-bold text-white mb-2">{project.title}</h2>
                    <div className="flex flex-wrap gap-3 w-full mb-4">
                        {project.tech.map((data, i) => (
                            <span key={i} className="px-4 py-1 text-[#31C887] bg-primary/10 border border-primary/20 rounded-full">
                                {data}
                            </span>
                        ))}
                    </div>

                    <p className="font-bold mt-2 text-lg md:text-xl">
                        <span className="text-primary p-2">
                            {"</>"}
                        </span>
                        Sobre o projeto
                    </p>

                    <p className="text-zinc-300 min-h-36">{project.description}</p>

                    <div className="flex flex-col gap-5 px-5 md:flex-row md:gap-8">

                        <a href={project.repositoryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 py-2 bg-[#059669] font-bold md:text-lg rounded-full w-full hover:bg-[#059669]/70">
                            <FaGithub className="text-2xl" />  Ver no GitHub
                        </a>

                        {project.deploymentUrl &&
                            <a href={project.deploymentUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 py-2 bg-[#059669] font-bold md:text-lg rounded-full w-full hover:bg-[#059669]/70">
                                <FiExternalLink className="text-2xl" /> Ver site
                            </a>
                        }
                    </div>

                </div>
                </div>
            </div>
        </div>
    )
}

export default ProjectDetailModal;