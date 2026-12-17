const CONFIG = {
  nome: "Jhon Muller",
  email: "jmuller.jhon80@gmail.com",
  whatsapp: "5537984182532",
};

const whatsappLink = (texto) => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(texto);

document.querySelectorAll("[data-brand]").forEach((el) => (el.textContent = CONFIG.nome));
document.querySelectorAll("[data-email-show]").forEach((el) => (el.textContent = CONFIG.email));
document.querySelectorAll("[data-wa-show]").forEach((el) => (el.textContent = "+" + CONFIG.whatsapp));
document.getElementById("ano").textContent = new Date().getFullYear();

const msgSimples = "Olá! Vim pela sua página e gostaria de um orçamento.";
document.querySelectorAll("[data-wa-simples]").forEach((el) => (el.href = whatsappLink(msgSimples)));


const form = document.getElementById("form-orcamento");
const erro = document.getElementById("erro");

function lerForm() {
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const demanda = form.demanda.value.trim();
    const valido = nome && demanda && form.email.checkValidity() && email;
    erro.hidden = !!valido;
    return valido ? { nome, email, demanda } : null;
}

// Envio por e-mail: abre o programa de e-mail do cliente já preenchido
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = lerForm();
    if (!d) return;
    
    const corpo = "Nome: " + d.nome + "\nE-mail: " + d.email + "\n\nDemanda:\n" + d.demanda;
    
    window.location.href =
        "mailto:" + CONFIG.email +
        "?subject=" + encodeURIComponent("Pedido de orçamento") +
        "&body=" + encodeURIComponent(corpo);
});

// Envio pelo WhatsApp com a demanda digitada
document.getElementById("enviar-whats").addEventListener("click", () => {
    const d = lerForm();
    if (!d) return; 
    window.open(
        whatsappLink("Olá! Sou " + d.nome + " (" + d.email + "). Gostaria de um orçamento.\n\nDemanda: " + d.demanda),
        "_blank",
        "noopener"
    );
});
