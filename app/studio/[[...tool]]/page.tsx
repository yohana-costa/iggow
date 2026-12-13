import { sanityProjectId } from "@/lib/sanity";
import { Studio } from "./Studio";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!sanityProjectId) {
    return (
      <main style={{ padding: 48, fontFamily: "system-ui, sans-serif", maxWidth: 640 }}>
        <h1>Sanity is not configured yet</h1>
        <p>
          Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and <code>NEXT_PUBLIC_SANITY_DATASET</code> (see README.md), then reload this
          page to open the IGGOW Studio.
        </p>
      </main>
    );
  }
  return <Studio />;
}
