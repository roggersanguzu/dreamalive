import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Dream Alive Network | A world of opportunity", short_name: "Dream Alive Network", description: "Scholarships, jobs, fellowships and opportunities. Keeping dreams alive.", start_url: "/", display: "standalone", background_color: "#f4f7fb", theme_color: "#001f54", icons: [{ src: "/image.png", sizes: "any", type: "image/png" }] };
}
