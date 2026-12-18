import type {MetadataRoute} from "next";
import {siteConfig} from "@/lib/site";
export default function sitemap():MetadataRoute.Sitemap{
 const routes=["","/about","/fleet","/services","/contact","/locations/ahmedabad","/locations/ahmedabad-to-vadodara","/locations/ahmedabad-to-vapi","/locations/narol","/privacy-policy","/terms","/disclaimer"];
 return routes.map(path=>({url:`${siteConfig.url}${path}`,lastModified:new Date(),changeFrequency:path===""||path.startsWith("/locations/")?"weekly":"monthly",priority:path===""?1:path.startsWith("/locations/") ? .85 : .65}));
}
