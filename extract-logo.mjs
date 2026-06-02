import { pdf } from "pdf-to-img";
import { writeFile } from "node:fs/promises";

const doc = await pdf("./TAXI   flori  puka logo.pdf", { scale: 4 });
let i = 0;
for await (const page of doc) {
  i++;
  await writeFile(`./logo-page-${i}.png`, page);
  console.log(`wrote logo-page-${i}.png`);
}
console.log(`Done. ${i} page(s).`);
