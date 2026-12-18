export const siteConfig = {
 name:"Mansi Roadways", tagline:"Moving forward. Since 1989.",
 description:"Looking for goods transport in Ahmedabad? Mansi Roadways provides industrial goods and factory equipment transportation from Ahmedabad to Vadodara (Baroda), Vapi and across India, with 12-wheel, 16-wheel and flatbed truck options.",
 url:process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === "production" ? "https://your-real-domain.com" : "http://localhost:3000"),
 address:{streetAddress:"Radhe Business Empire, Aslali",addressLocality:"Ahmedabad",addressRegion:"Gujarat",postalCode:"382427",addressCountry:"IN",full:"Radhe Business Empire, Aslali, Ahmedabad, Gujarat 382427"},
 contacts:{aryan:{name:"Aryan Chheda",phone:"+917021358411"},dharmesh:{name:"Dharmesh Chheda",phone:"+919924129941"}},
 whatsappNumber:process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919924129941"
};
export function whatsappUrl(message:string){return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;}
