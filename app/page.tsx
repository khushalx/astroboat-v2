export const revalidate = 900;

import { pageMetadata, SPACE_DESCRIPTION, SPACE_TITLE } from "@/lib/seo";
import { CoreTools } from "@/components/home/CoreTools";
import { Hero } from "@/components/home/Hero";
import { getUpcomingEvents } from "@/services/events-service";
import { getCurrentMoonData } from "@/services/moon-service";

export const metadata = pageMetadata({
  title: SPACE_TITLE,
  description: SPACE_DESCRIPTION,
  path: '/',
  noindex: false
})

export default async function HomePage() {
  const [events, moon] = await Promise.all([
    getUpcomingEvents(),
    getCurrentMoonData()
  ]);

  return (
    <>
      <Hero
        moon={moon}
        nextEvent={events[0] ?? null}
      />
      <CoreTools moon={moon} />
    </>
  );
}
