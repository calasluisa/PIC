import { LitElement, html } from "lit";

export class HolaMundo extends LitElement {

    nombre = "Cristopher";
    apellido = "Lasluisa";

    nombre_completo = this.nombre + " " + this.apellido; // Concatenación tradicional
    nombrescompleto = `${this.nombre} ${this.apellido}`; // Template Strings
    


    render() {
        return html`
        <p>Hola ${this.nombrescompleto} </p>
        `;
    }
}

customElements.define("hola-mundo", HolaMundo);
