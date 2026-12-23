// dist/ does not exist until the first build, so tell TypeScript what worker.ts imports from it.
declare module "*/dist/image-origins.json" {
  const imageOrigins: Record<string, string[]>;
  export default imageOrigins;
}
