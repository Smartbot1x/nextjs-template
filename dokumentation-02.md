# Mohameds NightapiProjekt

Mohamed Osman Wu-13

## tech stack

<div align="center">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" height="80" alt="react logo"  />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" height="80" alt="nextjs logo"  />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original-wordmark.svg" height="120" alt="tailwindcss logo"  />
</div>

###

## Kodeeksempel

```javascript
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function getAllEvents() {
  const cookieStore = await cookies();
  // guard clause
  if (!cookieStore.has("accessToken")) return redirect("/no-access");

  const response = await fetch("http://localhost:4000/events");
  const data = await response.json();
  return data;
}
```

(Hvad er det?)
Jeg har lavet en funktion, som er en server action.
(Hvad er formålet?)
Formålet er at hente data fra et API og returnere dataen.
(Hvordan sker det?)
Jeg bruger `fetch`-APIet til at lave en HTTP Request til web-APIet og jeg har lavet en guard clause i toppen af funktionen, som tjekker om `accessToken`-cookien findes.

(måske gå i detaljer med et enkelt element fra eksemplet)
