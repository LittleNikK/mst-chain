import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("gold-commodity");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
