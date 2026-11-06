import {cache} from "react";
import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {getDatabase} from "@/lib/db";
import type {Opportunity} from "@/lib/opportunities";
import {cataloguePost,scholarshipCatalogue} from "@/data/scholarships";
import ScholarshipDetail from "@/components/scholarship-detail";
import {siteUrl} from "@/lib/site-url";
export const dynamic="force-dynamic";
const getPost=cache(async(id:string):Promise<Opportunity|null>=>{
 const catalogue=cataloguePost(id);
 const lookup=async()=>{try{const db=await getDatabase();const stored=await db?.collection<Opportunity>("opportunities").findOne({id},{projection:{_id:0,author:0}});if(stored)return stored.status==="published"&&!stored.deleted?stored:null;return catalogue||null;}catch{return catalogue||null;}};
 return catalogue?Promise.race([lookup(),new Promise<Opportunity>(resolve=>setTimeout(()=>resolve(catalogue),1800))]):lookup();
});
export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata>{const post=await getPost((await params).id);return post?{title:post.title,description:post.summary,alternates:{canonical:`/opportunities/${post.id}`},openGraph:{title:post.title,description:post.summary,images:post.image?[post.image]:["/opengraph-image"]}}:{title:"Opportunity not found",robots:{index:false}};}
export default async function OpportunityPage({params}:{params:Promise<{id:string}>}){const post=await getPost((await params).id);if(!post)notFound();const structured={"@context":"https://schema.org","@type":"Article",headline:post.title,description:post.summary,datePublished:post.createdAt,dateModified:post.updatedAt,author:{"@type":"Organization",name:"Dream Alive Network"},url:`${siteUrl}/opportunities/${post.id}`};return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,"\\u003c")}}/><ScholarshipDetail post={post} count={scholarshipCatalogue.length} siteUrl={siteUrl}/></>;}
