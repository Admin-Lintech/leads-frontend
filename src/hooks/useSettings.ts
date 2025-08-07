import { useAppSelector } from "@/stores";

export default function useSettings() {
  const settings = useAppSelector((state) => state.settings);

  return settings;
}
