import { defineLive } from "next-sanity/live";

import { client } from "./client";
import { token } from "./token";

/**
 * The Live Content API requires a token with Viewer permissions.
 * Without it, only published content is served and real-time
 * updates / Visual Editing are disabled.
 */
export const { sanityFetch, SanityLive } = defineLive({
  client: client.withConfig({
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION,
    useCdn: false,
  }),
  serverToken: token,
  browserToken: token,
});
