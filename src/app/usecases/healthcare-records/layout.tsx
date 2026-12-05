import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("healthcare-records");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
