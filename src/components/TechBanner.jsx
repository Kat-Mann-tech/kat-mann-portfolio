import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiSupabase,
  SiGithub,
  SiFigma,
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa";

import "./TechBanner.css";

const technologies = [
  { name: "React", icon: SiReact },
  { name: "JavaScript", icon: SiJavascript },
  { name: "HTML", icon: SiHtml5 },
  { name: "CSS", icon: FaCss3Alt },
  { name: "Supabase", icon: SiSupabase },
  { name: "GitHub", icon: SiGithub },
  { name: "Figma", icon: SiFigma },
];

function TechBanner() {
  return (
    <section
      className="tech-banner"
      aria-label="Technologies and tools"
    >
      <ul className="tech-banner-inner">
        {technologies.map(({ name, icon: Icon }) => (
          <li className="tech-item" key={name}>
            <Icon aria-hidden="true" />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default TechBanner;