/* jelenitsd meg az állatot az oldalon
megjelenít metódus */

import { megjelenit } from "./kartya.js";
import Axolotl from "./Axolotl.js";

const axi = {
    kep: "kepek/kek_axolotl.jpg",
    nev: "Guppy"
}

const szuloELEM = document.querySelector(".tarolo");

const axo = new Axolotl(axi, szuloELEM);
/* példányosítom az Axolotl osztályt
a példány neve az lesz, hogy "axo" */
console.log(axo);
/* axo.megjelenit(); */

console.log(axo.szuloELEM);
console.log(axo.obj);
console.log(axo.getObj());//getterrel el tudom OLVASNI az értékét

const axi2 = {
    kep: "kepek/neon_axolotl.jpg",
    nev: "Duppy"
}
const axo2 = new Axolotl(axi2, szuloELEM);

/* minden axo, ha oltást kap, akkor legyen tulajdonság */
axo2.setObj("oltott")
axo.setObj("nem oltott")