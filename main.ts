// One Pound, One Perfect Banana Cake — make.fun entry program.
// Writes one complete classic banana cake recipe (<=1000 chars) to
// <MAKEFUN_OUTPUT_DIR>/entry.txt. Node 22, stdlib only, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `One Pound, One Perfect Banana Cake

Moist, golden, deeply banana: tender crumb, buttery edges, warm caramel-banana aroma.

1 lb (454 g) each: plain flour; softened butter; caster sugar; eggs (about 8 large); very ripe bananas (about 4 large), peeled, mashed. Plus 1 tsp baking soda, pinch of salt, 1 tsp vanilla.

Heat oven to 175°C (350°F). Grease and line a 23×13 cm (9×5 in) loaf tin. Beat butter and sugar 3–4 min until pale and fluffy. Add eggs one by one, beating after each. Stir in banana and vanilla. Sift in flour, baking soda, salt; fold just until no dry flour shows. Bake 55–65 min, until a skewer comes clean. Cool 10 min in the tin, then on a rack.

Variations: Chocolate — swap 60 g flour for cocoa, add 100 g chips. Spiced walnut — add 1 tsp cinnamon, 1/2 tsp nutmeg, 100 g walnuts.

Tips: Use black-spotted, soft bananas — unripe ones taste of nothing. Never overmix once flour is in, or the crumb turns tough. Don't open the oven before 45 min, or it sinks in the middle.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
