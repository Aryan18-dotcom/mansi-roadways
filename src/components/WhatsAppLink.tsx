import {ArrowUpRight} from "lucide-react";import {whatsappUrl} from "@/lib/site";
export function WhatsAppLink({children,label="Enquire on WhatsApp",message="Hello Mansi Roadways, I would like to enquire about industrial goods transportation. Please connect with me to discuss my cargo requirements.",className=""}:{children?:React.ReactNode;label?:string;message?:string;className?:string}){
 return <a className={`button button-primary ${className}`} href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" aria-label={`${label}, opens WhatsApp in a new tab`}><span>{children||label}</span><ArrowUpRight size={17}/></a>;
}
