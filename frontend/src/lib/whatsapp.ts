import { formatTaka } from "@/lib/format";

export function whatsAppReminderLink(params: {
  customerName: string;
  phone: string;
  shopName: string;
  currentBalance: number;
}): string {
  // 01XXXXXXXXX -> 8801XXXXXXXXX (WhatsApp international format chay)
  const internationalPhone = params.phone.startsWith("0")
    ? `88${params.phone}`
    : params.phone;

  const message =
    `Assalamu alaikum ${params.customerName} bhai, ${params.shopName} theke bolchi. ` +
    `Apnar current baki ${formatTaka(params.currentBalance)}. ` +
    `Shubidha moto porishodh korle upokar hoy. Dhonnobad.`;

  return `https://wa.me/${internationalPhone}?text=${encodeURIComponent(message)}`;
}