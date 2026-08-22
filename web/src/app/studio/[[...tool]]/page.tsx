export const dynamic = 'force-static';

import StudioClient from "./StudioClient";

export const metadata = {
  title: "Sanity Studio",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function StudioPage() {
  return <StudioClient />;
}
