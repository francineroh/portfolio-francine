// Captura o formulário e exibe mensagem ao enviar (simulação)
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formContato");
    const msg = document.getElementById("msg");

    if(form){
        form.addEventListener("submit", (e) => {
            e.preventDefault(); // Evita envio real
            msg.textContent = "Mensagem enviada com sucesso!";
            msg.style.color = "green";
            form.reset(); // limpa os campos
        });
    }
});