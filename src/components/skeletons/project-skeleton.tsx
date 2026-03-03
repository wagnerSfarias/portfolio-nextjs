
const ProjectSkeleton = () => {
    
    return (
        <div className="grid p-8 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {
                Array.from({ length: 6 }).map((_, index) => (
                    <article
                        key={index}
                        className=" bg-zinc-800 rounded-xl h-[418px] sm:h-[291px] md:h-[326px] relative">

                        <div className="p-5 absolute bottom-0 w-full flex flex-col gap-3 animate-pulse">
                            <div className="bg-zinc-700 h-5 w-2/5 rounded" />
                            <div className="bg-zinc-700 h-12 w-full rounded" />
                        </div>
                    </article>
                ))}
        </div>

    )
}
export default ProjectSkeleton;