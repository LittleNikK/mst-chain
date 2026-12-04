import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("decentralized-voting");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
