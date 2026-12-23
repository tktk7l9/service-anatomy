/** The day of the build in Japan ("YYYY-MM-DD"), where most readers are. */
export const BUILD_DATE = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
