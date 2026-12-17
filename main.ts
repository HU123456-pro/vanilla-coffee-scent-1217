// Luxury Vanilla Coffee Room Scent Recipe — entry program.
// Writes the recipe to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `VANILLA-COFFEE ROOM SCENT (stovetop simmer, no solvents, room scent only)

YOU NEED
- 500 ml water
- 2 tbsp whole coffee beans, lightly cracked (or 1 tbsp ground coffee)
- 1 vanilla pod, split, or 2 tsp vanilla extract
- 1 cinnamon stick
- 2 strips of orange peel
- 1 tsp brown sugar (deepens the caramel note)

METHOD
1. Everything into a small saucepan; bring to the barest simmer — lazy bubbles, never a rolling boil.
2. Keep on the lowest heat 30-45 minutes, topping up water as it drops. The room fills in about 10 minutes.
3. Strain, cool, and refrigerate the liquid; re-simmer up to 3 times over the week, adding fresh peel each time.

THE SCENT: warm café first — roasted coffee and vanilla — then cinnamon and orange underneath, like a hotel lobby that bakes. Balanced, never cloying, fully reproducible from a kitchen cupboard.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
