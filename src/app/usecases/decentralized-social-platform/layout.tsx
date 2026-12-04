import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("decentralized-social-platform");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
