import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("education-credentials");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
