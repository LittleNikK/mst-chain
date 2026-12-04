import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("insurance-automation");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
