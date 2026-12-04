import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("on-chain-certificate");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
