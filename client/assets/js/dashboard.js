const usuarioLogado = localStorage.getItem('usuarioLogado');

if (!usuarioLogado) {
    window.location.href = 'login.html';
}






const logoutLink = document.querySelector('a[href="login.html"]');

logoutLink.addEventListener('click', function (e) {
    e.preventDefault();
    localStorage.removeItem('usuarioLogado');
    window.location.href = 'login.html';
});





const links = document.querySelectorAll('.sidebar nav a');
const sections = document.querySelectorAll('.section');

function showSection(id) {
    sections.forEach(section => {
        section.classList.toggle('active', section.id === id);
    });

    links.forEach(link => {
        link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${id}`
        );
    });
}

links.forEach(link => {
    link.addEventListener('click', event => {
        const hash = link.getAttribute('href');

        if (hash.startsWith('#')) {
            event.preventDefault();
            const id = hash.substring(1);
            showSection(id);
            history.pushState(null, '', hash);
        }
    });
});

// Suporte a reload e botão voltar
window.addEventListener('load', () => {
    const id = location.hash.replace('#', '') || 'dashboard';
    showSection(id);
});







const usuario = JSON.parse(localStorage.getItem('usuarioLogado'));

if (!usuario) {
    window.location.href = 'login.html';
}

const info = document.querySelectorAll('.perfil-info p');

info[0].innerHTML = `<strong>Nome:</strong> ${usuario.nome}`;
info[1].innerHTML = `<strong>E-mail:</strong> ${usuario.email}`;
info[2].innerHTML = `<strong>CPF:</strong> ${usuario.cpf}`;
info[3].innerHTML = `<strong>Data de Cadastro:</strong> ${usuario.dataCadastro}`;
