interface Project {
  id: string;
  title: string;
  location: string;
  description: string;
  datePosted: string;
  tags: string[];
  hasAward: boolean;
  hasReport: boolean;
}

export const mockProjects: Project[] = [
  {
    id: "1",
    title: "Preciso de um site",
    location: "Belém - Pará",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Saepe veritatis repellat iusto illum cum provident labore architecto impedit, libero atque corporis voluptatibus aut voluptas? Asperiores tempore ut in error ea. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deleniti ad at aperiam blanditiis nisi incidunt sequi saepe, vol",
    datePosted: "04/06/2025 às 20:12",
    tags: ["Remoto", "Tecnologia", "Sites", "Programação"],
    hasAward: true,
    hasReport: true,
  },
  {
    id: "2",
    title: "Desenvolvimento de aplicativo mobile",
    location: "São Paulo - SP",
    description:
      "Preciso de um desenvolvedor experiente em React Native para criar um aplicativo de delivery. O projeto envolve integração com APIs, sistema de pagamento e geolocalização.",
    datePosted: "03/06/2025 às 14:30",
    tags: ["Mobile", "React Native", "API", "Remoto"],
    hasAward: false,
    hasReport: false,
  },
];
