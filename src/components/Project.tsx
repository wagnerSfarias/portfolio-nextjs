'use client'

import Image from "next/image";
import { useEffect, useState } from "react";
import ProjectDetailModal from "./ProjectDetailModal";
import axios, { AxiosError } from "axios";
import ProjectSkeleton from "./skeletons/project-skeleton";

export type TProject = {
    id: number;
    title: string;
    description: string;
    tech: string[];
    filePath: string;
    repositoryUrl: string;
    deploymentUrl: string;
}

const Project = () => {

    const [selectedProject, setSelectedProject] = useState<TProject | null>(null);
    const [projects, setProjects] = useState<TProject[]>([]);
    const [isSkeletonLoading, setIsSkeletonLoading] = useState(true);

    const fetchProjects = async () => {
        try {
            setIsSkeletonLoading(true);

            const response = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/projects`);

            setProjects(response.data);
        } catch (error) {
            if (error instanceof AxiosError) {
                return console.log(error.response?.data.message)
            }
        } finally {
            setIsSkeletonLoading(false);
        }
    }

    useEffect(() => {
        fetchProjects();
    }, [])

    return (
        <section id="projects" className="scroll-mt-14 md:scroll-mt-36 flex flex-col justify-center p-4">
            <div className="flex flex-col items-center gap-3">
                <h3 className="uppercase text-primary font-semibold sm:text-xl md:text-2xl">Meu Trabalho</h3>
                <h3 className="uppercase font-bold text-gray-100 font-asap sm:text-xl md:text-2xl">
                    Veja os projetos em destaque
                </h3>
            </div>

            {isSkeletonLoading && <ProjectSkeleton />}

            {(!isSkeletonLoading && projects && projects.length > 0) &&
                <div className="grid p-8 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {projects.map((project) => (
                        <article
                            key={project.id}
                            className="group relative bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-primary transition flex flex-col"
                        >
                            <div className="w-full aspect-video relative">
                                <Image
                                    src={project.filePath}
                                    alt={project.title}
                                    fill
                                    className="object-cover object-center w-full h-full transition-transform duration-300 group-hover:scale-105"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    priority
                                />
                            </div>
                            <div className="absolute inset-0 flex items-center justify-center backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <button onClick={() => setSelectedProject(project)} className="px-6 py-3 rounded-full bg-[#000]/80 backdrop-blur-sm uppercase text-white text-lg font-bold cursor-pointer hover:bg-[#000] transition-all active:bg-black/70 active:text-white/70">
                                    Ver detalhes
                                </button>
                            </div>
                            <div className="p-5 space-y-3 flex-1 flex flex-col">
                                <h3 className="text-xl font-semibold">{project.title}</h3>
                                <p className="text-zinc-400 text-sm line-clamp-3">
                                    {project.description}
                                </p>
                            </div>
                        </article>
                    ))}

                </div>
            }

            {selectedProject && <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
        </section>
    );
};

export default Project;
