export default class Axolotl {
    #obj = {}; /* privát adattag */
    constructor(obj = { kep, nev }, szuloELEM) {
        //this.obj = obj; /* publikus */
        this.#obj = obj; /* privát */
        this.szuloELEM = szuloELEM; /* publikus */
        
        this.megjelenit();

        const buttonELEM = document.querySelector(".kartya:last-child button");
        console.log(buttonELEM);
        buttonELEM.addEventListener("click", function (event) {
            console.log(event.target);
        })
    }
    megjelenit() {
        /* osztály tagfüggvénye az osztály adattagjain dolgozik */

        let kod = `
            <div class="kartya">
                <img src="${this.#obj.kep}" alt="${this.#obj.nev}">
                <p>${this.#obj.nev}</p>
                <button>Kedvenc ${this.#obj.nev}</button>
            </div>
        `;
        this.szuloELEM.insertAdjacentHTML("beforeend", kod);
    }

    getObj() {
        /* getter, a privát adattagot adja vissza */
        return this.#obj;
    }
    setObj(ertek) {
        if (ertek === "oltott") {
            this.#obj.oltott = true;
        } else if (ertek === "nem oltott") {
            this.#obj.oltott = false;
        } else {
            console.log("nem megfelelő az érték");
        }
        console.log(this.#obj);
    }
}