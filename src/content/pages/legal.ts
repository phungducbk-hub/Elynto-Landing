import type { PagesDictionary } from "./types";

type LegalEntries = Pick<PagesDictionary, "pricing" | "refund-policy">;

/**
 * Footer and breadcrumb names for the pages added by the LEGAL-PAGES directive. Their text comes from the CEO's
 * files (src/content/legal), rendered by src/components/legal/LegalView.tsx, not from these entries.
 */
export const legalPagesVi: LegalEntries = {
  pricing: { navLabel: "Bảng giá", eyebrow: "", title: "Bảng giá", description: "", sections: [] },
  "refund-policy": { navLabel: "Chính sách hoàn tiền", eyebrow: "", title: "Chính sách hoàn tiền", description: "", sections: [] },
};

export const legalPagesEn: LegalEntries = {
  pricing: { navLabel: "Pricing", eyebrow: "", title: "Pricing", description: "", sections: [] },
  "refund-policy": { navLabel: "Refund Policy", eyebrow: "", title: "Refund Policy", description: "", sections: [] },
};
