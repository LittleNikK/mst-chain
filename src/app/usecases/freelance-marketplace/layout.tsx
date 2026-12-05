import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("freelance-marketplace");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
