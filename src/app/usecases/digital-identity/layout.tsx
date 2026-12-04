import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("digital-identity");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
