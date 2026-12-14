import type { Locale } from "@/lib/i18n";

/**
 * Values for the {{PLACEHOLDERS}} in the legal and pricing texts. Every value except LANDING_COOKIES must come
 * from the CEO (LEGAL-PAGES directive §3): leave it null until then. A page whose text would still show "{{"
 * after filling is not published (see src/lib/legal/docs.ts).
 */
export const legalValues: Record<Locale, Record<string, string | null>> = {
  vi: {
    LEGAL_NAME: null,
    ADDRESS: null,
    PHONE: null,
    /** dd/MM/yyyy */
    EFFECTIVE_DATE: null,
    VN_REFUND_DAYS: null,
    ZOHO_REGION: null,
    LANDING_COOKIES:
      "**Trên elynto.io:** cookie `elynto-lang` (1 năm) ghi nhớ ngôn ngữ bạn chọn. Bộ nhớ trình duyệt lưu `elynto-lang` (bản sao lựa chọn ngôn ngữ) và `elynto-stats-consent` (lựa chọn của bạn về thống kê). Chỉ khi bạn cho phép thống kê: `elynto-vid` (mã trình duyệt ngẫu nhiên, đến khi bạn xóa), `elynto-visit` (hết hạn sau 30 phút không hoạt động) và `ely_attr` (thẻ chiến dịch của lần truy cập đầu tiên, 30 ngày). Website không tải script hay nội dung nhúng của bên thứ ba. Cookie `elynto_stats` (30 ngày) chỉ dùng khi chủ website đăng nhập trang thống kê nội bộ.",
  },
  en: {
    LEGAL_NAME: null,
    ADDRESS: null,
    PHONE: null,
    /** d MMMM yyyy */
    EFFECTIVE_DATE: null,
    VN_REFUND_DAYS: null,
    ZOHO_REGION: null,
    LANDING_COOKIES:
      "**On elynto.io:** the `elynto-lang` cookie (1 year) remembers the language you chose. Browser storage keeps `elynto-lang` (a copy of that choice) and `elynto-stats-consent` (your statistics choice). Only if you allow statistics: `elynto-vid` (a random browser ID, until you clear it), `elynto-visit` (expires after 30 minutes without activity) and `ely_attr` (the campaign tags of your first visit, 30 days). The website loads no third-party scripts or embeds. The `elynto_stats` cookie (30 days) is used only when the site owner signs in to the internal statistics page.",
  },
};
