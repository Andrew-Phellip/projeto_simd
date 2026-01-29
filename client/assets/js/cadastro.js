const form = document.getElementById('cadastro-form');


form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const cpf = document.getElementById('cpf').value.trim();
    const senha = document.getElementById('senha').value;
    const confirmarSenha = document.getElementById('confirmar-senha').value;

    if (senha !== confirmarSenha) {
        alert('As senhas não coincidem.');
        return;
    }
    
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    const usuarioExiste = usuarios.some(user =>
        user.email === email || user.cpf === cpf
    );

    if (usuarioExiste) {
        alert('Usuário já cadastrado com esse e-mail ou CPF.');
        return;
    }

    const dataCadastro = new Date().toLocaleDateString('pt-BR');

    const novoUsuario = {
        nome,
        email,
        cpf,
        senha,
        dataCadastro
    };

    usuarios.push(novoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    localStorage.setItem('usuarioLogado', JSON.stringify(novoUsuario));

    window.location.href = 'dashboard.html';
});
