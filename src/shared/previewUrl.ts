export const previewScheme = "deduup-preview";
export type PreviewKind = "thumbnail" | "tile" | "full";

/** A tiny version for the filmstrip. */
export const toTilePreviewUrl = (thumbnailUrl: string): string => thumbnailUrl.replace(`${previewScheme}://thumbnail/`, `${previewScheme}://tile/`);

/** The original-resolution URL for the same file and revision as a thumbnail URL. */
export const toFullPreviewUrl = (thumbnailUrl: string): string => thumbnailUrl.replace(`${previewScheme}://thumbnail/`, `${previewScheme}://full/`);
