import { ImageResponse } from "next/og";
import { getProfile, getProject, getProjects } from "@/lib/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 3600;
export const alt = "Project by Mohabbat Ali";

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const [project, profile] = await Promise.all([getProject((await params).slug), getProfile()]);
  const plate = (color: string, offset: number) => (
    <div style={{ position: "absolute", left: 60 + offset, top: 60 + offset, width: 1040, height: 470, borderRadius: 24, background: color }} />
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#12131b" }}>
        {plate("#7a5bc0", 40)}
        {plate("#4a72d4", 20)}
        <div style={{ position: "absolute", left: 60, top: 60, width: 1040, height: 470, borderRadius: 24, background: "#1a1b26", color: "#e6eaff", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 56 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>{project?.title ?? "Projects"}</div>
            <div style={{ fontSize: 34, marginTop: 22, color: "#95a0cb", lineHeight: 1.35 }}>{project?.tagline ?? ""}</div>
          </div>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 600, color: "#7aa2f7" }}>{`${profile.name}, ${profile.role.toLowerCase()}`}</div>
        </div>
      </div>
    ),
    size,
  );
}
