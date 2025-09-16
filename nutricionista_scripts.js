// Esta função é chamada ao submeter o formulário de login
function loginNutricionista(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  // Pega a lista de nutricionistas
  const nutricionistas = JSON.parse(localStorage.getItem("nutricionistas")) || [];

  // Procura por um nutricionista com o email e senha fornecidos
  const usuarioEncontrado = nutricionistas.find(u => u.email === email && u.senha === senha);

  if (usuarioEncontrado) {
    window.location.href = 'painel_nutricionista.html';
  } else {
    alert("Email ou senha incorretos.");
  }
}

// Função de cadastro da nutricionista
function cadastrarNutricionista(event) {
  event.preventDefault();
  const email = document.getElementById("cadEmail").value.trim();
  const senha = document.getElementById("cadSenha").value.trim();
  const msg = document.getElementById("mensagem");

  if (senha.length < 6) {
    msg.style.color = "red";
    msg.innerText = "A senha deve ter pelo menos 6 caracteres.";
    return;
  }

  let nutricionistas = JSON.parse(localStorage.getItem("nutricionistas")) || [];

  if (nutricionistas.find(n => n.email.toLowerCase() === email.toLowerCase())) {
    msg.style.color = "red";
    msg.innerText = "E-mail já cadastrado!";
    return;
  }

  nutricionistas.push({ email, senha });
  localStorage.setItem("nutricionistas", JSON.stringify(nutricionistas));

  msg.style.color = "green";
  msg.innerText = "Cadastro realizado com sucesso!";

  setTimeout(() => {
    window.location.href = "login_nutricionista.html";
  }, 1500);
}

// Função para redefinir a senha
function redefinirSenhaNutricionista(event) {
    event.preventDefault();
    const email = document.querySelector('input[type="email"]').value;
    const novaSenha = document.querySelector('input[type="password"]').value;
    const msg = document.getElementById("mensagem");

    let nutricionistas = JSON.parse(localStorage.getItem("nutricionistas")) || [];

    const usuarioIndex = nutricionistas.findIndex(u => u.email === email);

    if (usuarioIndex !== -1) {
        // Usuário encontrado, atualiza a senha
        nutricionistas[usuarioIndex].senha = novaSenha;
        localStorage.setItem("nutricionistas", JSON.stringify(nutricionistas));
        msg.style.color = "green";
        msg.innerText = "Senha redefinida com sucesso!";
    } else {
        // Usuário não encontrado
        msg.style.color = "red";
        msg.innerText = "E-mail não encontrado. Verifique se digitou corretamente.";
    }
}


// Função para abrir e fechar o menu de navegação lateral
function toggleMenu() {
    const menu = document.getElementById("nav-menu");
    if (menu) {
        menu.classList.toggle("show");
    }
}