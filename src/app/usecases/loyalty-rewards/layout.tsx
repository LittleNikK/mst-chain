import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("loyalty-rewards");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
