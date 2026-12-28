// Adds the current file version to a path in /public, for example /images/a.jpg?v=1a2b3c4d5e.
export const asset = (path) => `${path}?v=${process.env.NEXT_PUBLIC_ASSET_VERSION}`;
