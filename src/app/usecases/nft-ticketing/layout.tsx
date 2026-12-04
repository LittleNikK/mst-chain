import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("nft-ticketing");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
