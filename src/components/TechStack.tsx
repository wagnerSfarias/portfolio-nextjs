
import { TechBadge } from "./TechBadge";
import {
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs
} from "react-icons/fa";

export function TechStack() {
  const techs = [
    { label: "GitHub", icon: <FaGithub /> },
    { label: "HTML", icon: <FaHtml5 className="text-[#DD4B25]" /> },
    { label: "CSS", icon: <FaCss3Alt className="text-[#0273B7]" /> },
    { label: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
    { label: "TypeScript", icon: "/assets/typescript.svg" },
    { label: "React", icon: <FaReact className="text-cyan-400" /> },
    { label: "NextJS", icon: "/assets/next.jpeg" },
    { label: "React Native", icon: <FaReact className="text-cyan-400" /> },
    { label: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
    { label: "Tailwind", icon: "/assets/tailwind.svg" },
    { label: "Styled-components", icon: "/assets/styled-components.svg" },
    { label: "Postgres", icon: "/assets/postgres.svg" },
    { label: "Docker", icon: "/assets/docker.svg" },
    { label: "C#", icon: "/assets/c.svg" },
    { label: "Mongo", icon: "/assets/mongo.svg" },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-3 w-full md:w-3/5">
      {techs.map((tech) => (
        <TechBadge
          key={tech.label}
          icon={tech.icon}
          label={tech.label}
        />
      ))}
    </div>
  );
}
