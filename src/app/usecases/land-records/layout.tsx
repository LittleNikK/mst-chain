import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("land-records");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
