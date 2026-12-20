import { siteConfig } from "@/content/site";

export type ContactChannelId = "email" | "phone" | "whatsapp";

export type ContactChannel = {
  id: ContactChannelId;
  label: string;
  value: string;
  helper: string;
  available: boolean;
};

function clean(value: string): string {
  return value.trim();
}

export function getContactChannels(): ContactChannel[] {
  const email = clean(siteConfig.contact.email);
  const phone = clean(siteConfig.contact.phone);
  const whatsapp = clean(siteConfig.contact.whatsapp);

  return [
    {
      id: "email",
      label: "Email",
      value: email || "To be added",
      helper: email ? "Send your message to this address" : "Contact detail coming soon",
      available: Boolean(email),
    },
    {
      id: "phone",
      label: "Phone",
      value: phone || "To be added",
      helper: phone ? "Call or save this number" : "Contact detail coming soon",
      available: Boolean(phone),
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: whatsapp || "To be added",
      helper: whatsapp ? "Message this number on WhatsApp" : "Contact detail coming soon",
      available: Boolean(whatsapp),
    },
  ];
}

export function hasDirectContact(): boolean {
  return getContactChannels().some((channel) => channel.available);
}
