import { DesignServices, Code, BusinessCenter } from "@mui/icons-material";

interface OpportunityData {
  id: string;
  category: string;
  icon: React.ReactNode;
  total: number;
  locations: {
    local: number;
    remote: number;
  };
}

export const opportunitiesData: OpportunityData[] = [
  {
    id: "1",
    category: "Design",
    icon: <DesignServices />,
    total: 5,
    locations: { local: 2, remote: 3 },
  },
  {
    id: "2",
    category: "Desenvolvimento",
    icon: <Code />,
    total: 8,
    locations: { local: 3, remote: 5 },
  },
  {
    id: "3",
    category: "Negócios",
    icon: <BusinessCenter />,
    total: 2,
    locations: { local: 1, remote: 1 },
  },
];

interface PerformanceData {
  id: string;
  category: string;
  icon: React.ReactNode;
  total: number;
  locations: {
    local: number;
    remote: number;
  };
}

export const performanceData: PerformanceData[] = [
  {
    id: "1",
    category: "Design",
    icon: <DesignServices />,
    total: 5,
    locations: { local: 2, remote: 3 },
  },
  {
    id: "2",
    category: "Desenvolvimento",
    icon: <Code />,
    total: 8,
    locations: { local: 3, remote: 5 },
  },
  {
    id: "3",
    category: "Negócios",
    icon: <BusinessCenter />,
    total: 4,
    locations: { local: 2, remote: 2 },
  },
];
