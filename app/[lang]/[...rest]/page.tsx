import { notFound } from "next/navigation";

/** Any unknown path under a locale renders the styled 404. */
export default function CatchAll() {
  notFound();
}
