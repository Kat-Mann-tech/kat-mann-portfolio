import energyChampionsImage from "../assets/projects/energy-champions.webp";
import kiddleCarpentryImage from "../assets/projects/kiddle-carpentry.jpeg";

const projects = [
  {
    id: 1,
    title: "Energy Champions",
    category: "Full-stack web application",
    description:
      "A people-first digital solution designed to support community energy volunteers, streamline data collection and improve the volunteer experience.",
    technologies: ["React", "Supabase", "PWA"],
    image: energyChampionsImage,
    link: "/projects/energy-champions",
    liveUrl: null,
    featured: true,
    status: "Completed",
  },
  {
    id: 2,
    title: "Kiddle Carpentry",
    category: "Responsive website",
    description:
      "A responsive business website designed to showcase craftsmanship, communicate services clearly and make customer enquiries simple.",
    technologies: ["React", "CSS", "Web3Forms"],
    image: kiddleCarpentryImage,
    link: "/projects/kiddle-carpentry",
    liveUrl: "https://kiddle-carpentry.pages.dev",
    featured: false,
    status: "Completed",
  },
  {
    id: 3,
    title: "MYS Beauty",
    category: "UI/UX design & responsive website",
    description:
      "A modern, user-centred beauty website designed to showcase treatments, reflect the brand's identity and create a seamless journey from discovering services to booking appointments.",
    technologies: ["Figma", "React", "CSS", "Acuity Scheduling"],
    image: null,
    link: "/projects/mys-beauty",
    liveUrl: null,
    featured: false,
    status: "In development",
  },
];

export default projects;