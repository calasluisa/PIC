import { LitElement, html, css } from "lit";

export class SumarNumeros extends LitElement {

  static properties = {
    numero1: { type: String },
    numero2: { type: String },
    resultado: { type: Number },
    mensajeError: { type: String }
  };

  constructor() {
    super();
    this.numero1 = "";
    this.numero2 = "";
    this.resultado = 0;
    this.mensajeError = "";
  }


  actualizarValor(e) {
    const id = e.target.id;
    const valor = e.target.value;

    if (id === "num1") {
      this.numero1 = valor;
    } else if (id === "num2") {
      this.numero2 = valor;
    }

    this.sumar();
  }

  sumar() {
    const n1 = parseFloat(this.numero1);
    const n2 = parseFloat(this.numero2);

    if (isNaN(n1) || isNaN(n2)) {
      this.mensajeError = "Solo se permiten números.";
      this.resultado = "";
      return;
    }

    this.mensajeError = "";
    this.resultado = n1 + n2;
  }

  render() {
    return html`
      <div class="contenedor">
        
        <input 
          id="num1"
          type="text"
          placeholder="Ingrese el primer número"
          @input="${this.actualizarValor}"
        >

        <input 
          id="num2"
          type="text"
          placeholder="Ingrese el segundo número"
          @input="${this.actualizarValor}"
        >

        ${this.mensajeError
          ? html`<div class="error">${this.mensajeError}</div>`
          : html`<p>Resultado: <strong>${this.resultado}</strong></p>`
        }

      </div>
    `;
  }
}

customElements.define("sumar-numeros", SumarNumeros);
