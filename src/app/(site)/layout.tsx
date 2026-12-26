import { Gutter } from "@/components/ide/gutter";
import { Workbench } from "@/components/ide/workbench";
import { getProfile, getProjects } from "@/lib/data";
import { siteFiles } from "@/lib/files";

// Pages are static and refresh hourly. Saving in the admin refreshes them at once.
export const revalidate = 3600;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [profile, projects] = await Promise.all([getProfile(), getProjects()]);
  return (
    <Workbench files={siteFiles(projects)} profile={profile}>
      <div className="@container relative">
        <Gutter />
        <div className="relative">{children}</div>
      </div>
    </Workbench>
  );
}
