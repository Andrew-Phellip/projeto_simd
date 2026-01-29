const form = document.getElementById('login-form');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;

    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    const usuario = usuarios.find(user =>
        user.email === email && user.senha === senha
    );

    if (!usuario) {
        alert('E-mail ou senha inválidos.');
        return;
    }

    localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
    window.location.href = 'dashboard.html';
});
