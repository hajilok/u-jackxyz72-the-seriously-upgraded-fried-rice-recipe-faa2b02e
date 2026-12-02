// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Sandy Golden Yolk Prawn Fried Rice (2)
3 cups cold cooked jasmine rice, loosened. Protein: 200g prawns. Egg: 2 beaten, pinch salt. Veg: 100g sweetcorn, 80g peas, 1 red pepper diced. Aromatics: 3 salted yolks steamed/mashed, 15 curry leaves, 2 red chillies sliced, 3 garlic minced, 4 spring onions sliced. Sauce: 40g butter, 1 tbsp fish sauce, 1 tsp sugar, 1/2 tsp white pepper, zest+juice 1/2 lime.
1) Smoking wok, 1 tbsp oil: egg 20s scramble, remove. 2) High heat: prawns 90s till pink, remove. 3) Medium: butter+yolks 1min till foaming/sandy; curry leaves/chilli/garlic 30s. 4) Highest: rice/corn/pepper spread flat 45s to toast, toss 2min. Add peas, seasonings, prawns, egg; toss 1min. Off heat: lime+spring onions.
Variations: 1) 200g chicken thigh+Thai basil for prawns/curry leaves. 2) Tofu+mushrooms, soy for fish sauce.
Tips: 1 Separate: day-old cold rice loosened first. 2 Smoky: smoking wok, small batch, rice charred undisturbed. 3 Never soggy: dry veg, sparing sauce, no lid, serve now.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
