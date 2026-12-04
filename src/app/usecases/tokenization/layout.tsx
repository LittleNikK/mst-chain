import { getUseCaseMetadata } from "../_lib/catalog";

export const metadata = getUseCaseMetadata("tokenization");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
