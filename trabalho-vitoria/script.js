document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    const formMessage = document.getElementById('formMessage');
    const submitButton = this.querySelector('button[type="submit"]');

    // Validação básica
    if (nome === '' || email === '' || mensagem === '') {
        formMessage.style.color = 'red';
        formMessage.textContent = 'Por favor, preencha todos os campos.';
        return;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        formMessage.style.color = 'red';
        formMessage.textContent = 'Por favor, insira um email válido.';
        return;
    }

    // Mostrar loading
    submitButton.disabled = true;
    submitButton.textContent = 'Enviando...';
    formMessage.textContent = '';

    try {
        const response = await fetch('http://localhost:5000/enviar-contato', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                nome: nome,
                email: email,
                mensagem: mensagem
            })
        });

        const data = await response.json();

        if (data.success) {
            formMessage.style.color = 'green';
            formMessage.textContent = data.message;
            this.reset();
        } else {
            formMessage.style.color = 'red';
            formMessage.textContent = data.message || 'Erro ao enviar mensagem. Tente novamente.';
        }
    } catch (error) {
        console.error('Erro:', error);
        formMessage.style.color = 'red';
        formMessage.textContent = 'Erro de conexão. Verifique se o servidor está rodando.';
    } finally {
        // Restaurar botão
        submitButton.disabled = false;
        submitButton.textContent = 'Enviar';
    }
});