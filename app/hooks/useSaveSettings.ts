import { useRef } from "react";
import { updateSettings } from "~/api/admin-api";
import type { SiteSettingsDto } from "~/api/dto";

export function useSaveSettings(initial: SiteSettingsDto) {
  const saved = useRef(initial);

  return async (values: Partial<SiteSettingsDto>) => {
    const changes = Object.fromEntries(
      Object.entries(values).filter(([key, value]) => {
        const previous = saved.current[key as keyof SiteSettingsDto] ?? null;
        return JSON.stringify(value) !== JSON.stringify(previous);
      }),
    );
    if (Object.keys(changes).length === 0) return;
    await updateSettings(changes);
    saved.current = { ...saved.current, ...values };
  };
}
