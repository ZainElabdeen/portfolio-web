import { requireAdmin } from "@/lib/auth";
import { readHiddenKeys } from "@/lib/site-content";
import { contentGroups } from "@/lib/visibility";
import VisibilityList from "./visibility-list";

export default async function PublicSitePage() {
  await requireAdmin();

  const hidden = await readHiddenKeys().catch((error) => {
    console.error("Failed to read content visibility:", error);
    return null;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Public site</h2>
        <p className="text-muted-foreground">
          Choose what visitors see, in both designs. Changes go live in a few seconds.
        </p>
      </div>
      {hidden ? (
        <VisibilityList groups={contentGroups} hidden={hidden} />
      ) : (
        <p role="alert" className="rounded-md border border-dashed p-6 text-sm">
          The database could not be reached, so nothing can be changed now. The public site keeps
          working. Resume the database, then reload this page.
        </p>
      )}
    </div>
  );
}
