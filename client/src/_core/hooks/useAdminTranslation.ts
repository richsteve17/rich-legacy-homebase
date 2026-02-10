import { getAdminTranslation } from "@shared/i18n";

/**
 * Hook for admin interface translations (English only)
 * Use this in admin pages and components
 */
export function useAdminTranslation() {
  return (key: string): string => {
    return getAdminTranslation(key);
  };
}
