/* =========================================================
   CONFIGURACIÓN — es el único archivo JS que necesitás editar
   ========================================================= */
window.WETRAIN_CONFIG = {
  // Número en formato internacional, solo dígitos
  whatsapp: "5491130211129",
  email: "soporte@wetrainsimulation.com",

  // Videos: pegá solo el ID de YouTube.
  // Ejemplo: en https://www.youtube.com/watch?v=ABC123xyz00 el ID es ABC123xyz00
  // vertical: true  → para Shorts (formato celular)
  // opciones: [...] → varios videos en un mismo botón, con selector dentro del modal
  videos: {
    "kit-esencial":      { titulo: "Nivel Esencial",                   id: "Hhuig-uhg0I" },
    "kit-intermedio":    { titulo: "Nivel Intermedio",                 id: "BDBL1CuYUKg", vertical: true },
    "hdc":               { titulo: "Hernia Diafragmática (HDC)",
                           opciones: [
                             { nombre: "Malla",           id: "OgwGN43XGKE" },
                             { nombre: "Cierre primario", id: "DFDErH58_j0" }
                           ] },
    "ate":               { titulo: "Atresia de Esófago (ATE)",         id: "6dJBe3Wcn6E" },
    "pectus-hammock":    { titulo: "Pectus: Hammock",                  id: "OofNzmYR5UE" },
    "pectus-elevacion":  { titulo: "Pectus: Elevación Esternal",       id: "neTmNpY4Biw" },
    "pectus-implantes":  { titulo: "Pectus: Implantes",                id: "kv-FWmjr0j0" },
    "crio-endoscopica":  { titulo: "Crioanalgesia: Simulador Endoscópico", id: "XHab_3nnrrk" },
    "crio-percutanea":   { titulo: "Crioanalgesia: Simulador Percutáneo",  id: "n3BFVaEK16c" }
  },

  // Formulario: completá UNA de las dos opciones.
  // Si ambas están vacías, se abre el email del visitante con el mensaje armado.
  formulario: {
    web3formsKey: "",      // Access Key de https://web3forms.com
    formspreeEndpoint: ""  // Ejemplo: https://formspree.io/f/abcdwxyz
  },

  // Cuando la traducción de i18n-en.js esté completa, cambiá a ["es", "en"]
  // y el selector de idioma aparece solo.
  idiomas: ["es"]
};
