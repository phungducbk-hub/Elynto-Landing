import type { Locale } from "@/lib/i18n";

/**
 * Values for the {{PLACEHOLDERS}} in the legal and pricing texts. Every value except LANDING_COOKIES comes from
 * the CEO (LEGAL-PAGES directive §3; given 15/12/2026): never invent one, and set a value back to null to take its
 * pages offline. A page whose text would still show "{{" after filling is not published (src/lib/legal/docs.ts).
 * ADDRESS (as on the registration papers, with the country; CEO 16/12/2026) and PHONE are written exactly as the CEO
 * gave them. EFFECTIVE_DATE is the day the pages go to production (CEO 16/12/2026; released 16/12/2026): change both
 * languages together if the text is republished; the tests read the dates from here. ZOHO_REGION follows each table's own naming ("Hoa Kỳ" /
 * "United States", as for Clerk and OpenAI); the dates follow the directive's formats.
 */
export const legalValues: Record<Locale, Record<string, string | null>> = {
  vi: {
    LEGAL_NAME: "Phùng Xuân Đức",
    ADDRESS: "Đông Viên - Hữu Văn - Chương Mỹ - Hà Nội - Việt Nam",
    PHONE: "+84949908456",
    /** dd/MM/yyyy */
    EFFECTIVE_DATE: "16/12/2026",
    VN_REFUND_DAYS: "7",
    ZOHO_REGION: "Hoa Kỳ",
    LANDING_COOKIES:
      "**Trên elynto.io:** cookie `elynto-lang` (1 năm) ghi nhớ ngôn ngữ bạn chọn. Bộ nhớ trình duyệt lưu `elynto-lang` (bản sao lựa chọn ngôn ngữ), `elynto-stats-consent` (lựa chọn của bạn về thống kê) và, nếu bạn từ chối thống kê, `elynto-stats-optout` (ghi nhận việc từ chối, đến khi bạn đổi lựa chọn). Chỉ khi bạn cho phép thống kê: `elynto-vid` (mã trình duyệt ngẫu nhiên, đến khi bạn xóa), `elynto-visit` (lượt truy cập hiện tại; lượt mới bắt đầu sau 30 phút không hoạt động) và `ely_attr` (thẻ chiến dịch, trang đến đầu tiên và tên miền trang giới thiệu của lần đầu bạn đến từ một liên kết chiến dịch, 30 ngày). Website không tải script hay nội dung nhúng của bên thứ ba. Cookie `elynto_stats` (30 ngày) chỉ dùng khi chủ website đăng nhập trang thống kê nội bộ.",
  },
  en: {
    LEGAL_NAME: "Phùng Xuân Đức",
    ADDRESS: "Đông Viên - Hữu Văn - Chương Mỹ - Hà Nội - Việt Nam",
    PHONE: "+84949908456",
    /** d MMMM yyyy */
    EFFECTIVE_DATE: "16 December 2026",
    VN_REFUND_DAYS: "7",
    ZOHO_REGION: "United States",
    LANDING_COOKIES:
      "**On elynto.io:** the `elynto-lang` cookie (1 year) remembers the language you chose. Browser storage keeps `elynto-lang` (a copy of that choice), `elynto-stats-consent` (your statistics choice) and, if you refuse statistics, `elynto-stats-optout` (records the refusal until you change it). Only if you allow statistics: `elynto-vid` (a random browser ID, until you clear it), `elynto-visit` (the current visit; a new one starts after 30 minutes without activity) and `ely_attr` (the campaign tags, first page and referring domain of your first visit from a campaign link, 30 days). The website loads no third-party scripts or embeds. The `elynto_stats` cookie (30 days) is used only when the site owner signs in to the internal statistics page.",
  },
};

/**
 * Values that differ for one page, used before the shared ones above. The Privacy Policy changed after the first
 * release (the §8 `ely_intent` bullet, live 17/12/2026), so its date at the top is that day, as its §10 says the date
 * shows the latest version (CEO, 17/12/2026). The other pages keep the shared EFFECTIVE_DATE.
 */
export const legalPageValues: Partial<Record<"pricing" | "terms" | "refund-policy" | "privacy", Record<Locale, Record<string, string>>>> = {
  privacy: {
    vi: { EFFECTIVE_DATE: "17/12/2026" },
    en: { EFFECTIVE_DATE: "17 December 2026" },
  },
};
