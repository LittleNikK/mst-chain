import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("charity-donation");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
