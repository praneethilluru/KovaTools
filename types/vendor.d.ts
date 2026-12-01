declare module "@it-tools/oggen" {
  export function generateMeta(
    data: Record<string, unknown>,
    options?: { generateTwitterCompatibleMeta?: boolean }
  ): string;
}
