import DreamBoard from "@/components/dream-board";
import { getOpportunities } from "@/lib/opportunities";
import { scholarshipCatalogue } from "@/data/scholarships";
export const dynamic = "force-dynamic";
export default async function Home() {
  const result = await Promise.race([
    getOpportunities().then(posts=>({posts,unavailable:false})),
    new Promise<{posts:typeof scholarshipCatalogue;unavailable:boolean}>(resolve=>setTimeout(()=>resolve({posts:scholarshipCatalogue,unavailable:true}),1800)),
  ]);
  return <DreamBoard {...result}/>;
}
