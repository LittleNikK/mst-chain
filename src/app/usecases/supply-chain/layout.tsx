import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("supply-chain");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
