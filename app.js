// Referencias al DOM 
const inputEmail = document.getElementById('email');
const errorEmail = document.getElementById('error-email');
const inputPass1 = document.getElementById('pass1');
const errorPass = document.getElementById('error-pass');
const formulario = document.getElementById('form-registro');


const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const regexPassword = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/; 


inputEmail.addEventListener('keyup', (evento) => {
    const valor = evento.target.value;

    if (valor === "") {
        inputEmail.classList.remove('input-success', 'input-error');
        errorEmail.style.display = "none";
    } else if (regexEmail.test(valor)) {
        inputEmail.classList.remove('input-error');
        inputEmail.classList.add('input-success');
        errorEmail.style.display = "none";
    } else {
        inputEmail.classList.remove('input-success');
        inputEmail.classList.add('input-error');
        errorEmail.style.display = "block";
    }
});


inputPass1.addEventListener('keyup', (evento) => {
    const valor = evento.target.value;

    if (valor === "") {
        inputPass1.classList.remove('input-success', 'input-error');
        errorPass.style.display = "none";
    } else if (regexPassword.test(valor)) {
        inputPass1.classList.remove('input-error');
        inputPass1.classList.add('input-success');
        errorPass.style.display = "none";
    } else {
        inputPass1.classList.remove('input-success');
        inputPass1.classList.add('input-error');
        errorPass.style.display = "block";
    }
});


formulario.addEventListener('submit', function(evento) {
    evento.preventDefault(); 
    
    // Bloquear el registro si hay errores en rojo
    if (!regexEmail.test(inputEmail.value) || !regexPassword.test(inputPass1.value)) {
        alert("Por favor, corrige los errores marcados en rojo antes de continuar.");
        return;
    }

    const pass2 = document.getElementById('pass2').value;
    const fechaNac = new Date(document.getElementById('fecha-nac').value);
    
    
    if (inputPass1.value !== pass2) {
        alert("Las contraseñas no coinciden. Por favor, revísalas.");
        return; 
    }

    
    const hoy = new Date();
    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const mes = hoy.getMonth() - fechaNac.getMonth();
    
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNac.getDate())) {
        edad--;
    }

    if (edad < 18) {
        alert("Lo sentimos. Debes tener al menos 18 años para poder crear una cuenta en ScoreVault.");
        return; 
    }

    window.location.href = 'dashboard.html';
});