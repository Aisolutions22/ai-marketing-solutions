export const PORTFOLIO_URL = "https://aisolutions-n8n.com";
export const PROJECTS_URL = "https://aisolutions-n8n.com/projects";
export const COMPANY_URL = "https://aisolutions-egypt.com";
export const FACEBOOK_URL = "https://www.facebook.com/aisolutionsegypt";
export const EMAIL = "sales@aisolutions-egypt.com";
export const PHONE_DISPLAY = "+20 103 829 0203";

export const whatsappUrl = (text: string) => `https://wa.me/201038290203?text=${encodeURIComponent(text)}`;

export const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};
