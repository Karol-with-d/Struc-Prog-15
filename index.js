let numeroSecreto;
let suma = 0;
let saldo = 1000;
let limiteAlcanzado = false;


function mostrarEjercicio(num) {
    document.getElementById('menu').style.display = 'none';
    document.getElementById('ejercicio' + num).classList.add('active');
    

    if (num === 1) {
        numeroSecreto = Math.floor(Math.random() * 10) + 1;
        document.getElementById('output1').innerHTML = '';
    } else if (num === 2) {
        suma = 0;
        limiteAlcanzado = false;
        document.getElementById('output2').innerHTML = '';
    } else if (num === 3) {
        document.getElementById('output3').innerHTML = '';
    } else if (num === 4) {
        saldo = 1000;
        document.getElementById('saldo').textContent = saldo;
        document.getElementById('output4').innerHTML = '';
    }
}


function volverMenu() {
    document.querySelectorAll('.ejercicio').forEach(ej => {
        ej.classList.remove('active');
    });
    document.getElementById('menu').style.display = 'flex';
}

// EJERCICIO 1: 
function adivinar() {
    const intento = parseInt(document.getElementById('intento').value);
    const output = document.getElementById('output1');
    
    if (!intento || intento < 1 || intento > 10) {
        output.innerHTML += '<p class="error">Por favor, ingresa un número válido entre 1 y 10</p>';
        return;
    }
    
    if (intento === numeroSecreto) {
        output.innerHTML += `<p class="success">¡Correcto! El número era ${numeroSecreto}.</p>`;
        document.querySelector('#ejercicio1 button:not(.btn-volver)').disabled = true;
    } else {
        output.innerHTML += `<p class="error">¡Incorrecto! Intenta otra vez.</p>`;
    }
    
    document.getElementById('intento').value = '';
}

// EJERCICIO 2: 
function sumar() {
    if (limiteAlcanzado) return;
    
    const numero = parseFloat(document.getElementById('numero').value);
    const output = document.getElementById('output2');
    
    if (!numero) {
        output.innerHTML += '<p class="error">Por favor, ingresa un número válido</p>';
        return;
    }
    
    suma += numero;
    
    if (suma > 100) {
        output.innerHTML += `<p class="success">¡Límite alcanzado! Suma total: ${suma}</p>`;
        limiteAlcanzado = true;
        document.querySelector('#ejercicio2 button:not(.btn-volver)').disabled = true;
    } else {
        output.innerHTML += `<p class="info">Suma actual: ${suma}</p>`;
    }
    
    document.getElementById('numero').value = '';
}

// EJERCICIO 3:
function validarPassword() {
    const password = document.getElementById('password').value;
    const output = document.getElementById('output3');
    
    const tiene8Chars = password.length >= 8;
    const tieneMayuscula = /[A-Z]/.test(password);
    const tieneNumero = /[0-9]/.test(password);
    
    output.innerHTML = '';
    
    if (tiene8Chars && tieneMayuscula && tieneNumero) {
        output.innerHTML = '<p class="success">¡Contraseña válida! Registro exitoso.</p>';
        document.querySelector('#ejercicio3 button:not(.btn-volver)').disabled = true;
    } else {
        output.innerHTML = '<p class="error">Contraseña no válida. Verifica los requisitos:</p>';
        if (!tiene8Chars) {
            output.innerHTML += '<p> Debe tener al menos 8 caracteres</p>';
        } else {
            output.innerHTML += '<p> Tiene al menos 8 caracteres</p>';
        }
        if (!tieneMayuscula) {
            output.innerHTML += '<p> Debe tener al menos una mayúscula</p>';
        } else {
            output.innerHTML += '<p> Tiene al menos una mayúscula</p>';
        }
        if (!tieneNumero) {
            output.innerHTML += '<p> Debe tener al menos un número</p>';
        } else {
            output.innerHTML += '<p> Tiene al menos un número</p>';
        }
    }
}

// EJERCICIO 4: 
function retirar() {
    const monto = parseFloat(prompt('¿Cuánto deseas retirar?'));
    const output = document.getElementById('output4');
    
    if (!monto || monto <= 0) {
        output.innerHTML += '<p class="error">Monto inválido</p>';
        return;
    }
    
    if (monto > saldo) {
        output.innerHTML += '<p class="error">Saldo insuficiente</p>';
    } else {
        saldo -= monto;
        document.getElementById('saldo').textContent = saldo;
        output.innerHTML += `<p class="success">Retiro exitoso de $${monto}. Nuevo saldo: $${saldo}</p>`;
    }
}

function depositar() {
    const monto = parseFloat(prompt('¿Cuánto deseas depositar?'));
    const output = document.getElementById('output4');
    
    if (!monto || monto <= 0) {
        output.innerHTML += '<p class="error">Monto inválido</p>';
        return;
    }
    
    saldo += monto;
    document.getElementById('saldo').textContent = saldo;
    output.innerHTML += `<p class="success">Depósito exitoso de $${monto}. Nuevo saldo: $${saldo}</p>`;
}

function consultarSaldo() {
    const output = document.getElementById('output4');
    output.innerHTML += `<p class="info">Tu saldo actual es: $${saldo}</p>`;
}

document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const activeEj = document.querySelector('.ejercicio.active');
        if (activeEj) {
            const btn = activeEj.querySelector('button:not(.btn-volver)');
            if (btn && !btn.disabled) btn.click();
        }
    }
});