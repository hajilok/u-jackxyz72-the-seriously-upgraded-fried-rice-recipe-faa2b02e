// SPDX-License-Identifier: MIT
const fs = require("fs");
const path = require("path");

const entry = `Upgraded Fried Rice (2 servings)
3 cups cold day-old jasmine rice, loosened
200g chicken thigh, 1cm cubes +1 tsp soy+1/2 tsp cornstarch
2 eggs beaten +pinch salt
1 cup peas/carrots; 3 spring onions, whites/greens split
3 garlic cloves minced; 1 tbsp ginger; 1 red chilli sliced
Sauce: 2 tbsp light soy,1 tsp dark soy,1 tbsp oyster sauce,1 tsp sesame oil,1/2 tsp sugar,1 tsp rice vinegar,1/4 tsp white pepper
1 Smoking-hot wok,1 tbsp oil: egg 30s soft-scramble,remove.
2 High,1 tbsp oil: chicken 3-4min golden,remove.
3 Medium-high,1 tbsp oil: onion whites,garlic,ginger,chilli 30s.
4 High: rice spread flat,press 60s,toss;repeat 3min toasty.
5 Return chicken/egg,veg 1min;sauce round hot edge,toss 60s;greens on top.
Variations: A Kimchi-bacon:100g bacon+1/2 cup kimchi for chicken,skip sugar. B Prawn-pineapple:200g prawns+1/2 cup pineapple+1 tsp fish sauce.
Tips:1 Separate:cold dry rice,hot wok. 2 Smoky:sauce on hot metal,leave rice still. 3 Never soggy:no lid,scant sauce,high heat,serve now.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry + "\n");
