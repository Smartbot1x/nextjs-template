import { getAllEvents } from "@/lib/dal";
import Image from "next/image";

export default async function EventsPage() {
  const events = await getAllEvents();
  console.log("events", events);

  return (
    <>
      <h1>events</h1>
      {events.data.map((event) => (
        <section key={event.id}>
          <h2>{event.title}</h2>
          <p>{event.description}</p>
          {/* <Image
            src={event.asset.url}
            alt={event.asset.altText}
            width={event.asset.width}
            height={event.asset.height}
          /> */}
        </section>
      ))}
    </>
  );
}
