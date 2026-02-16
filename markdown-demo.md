# overskrift 1

## overskrift 2

### overskrift 3

lorem ipsum dolor sit amet.  
lorem ipsum dolor sit amet.

- punkt 1
- punkt 2
- punkt 3

Denne tekst er **fed**

Denne tekst er _kursiv_

Denne tekst er **_både fed og kursiv_**

[Dette er et link](./src/components/LoginForm/action.js)

[Google](https://google.com)

![Billede af en killing](https://kattesele.dk/wp-content/uploads/2023/05/soed-kattekilling.jpg)

Dette er et inline `<p></p>` kode.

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
