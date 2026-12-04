import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("carbon-credit");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
