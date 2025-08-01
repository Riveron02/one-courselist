let numeroSecreto = 0;
let intentos;
let numerosSorteados = [];
let numeroMaximo = 10;


function asignarTextoElemento (elemento, texto) {
    let titulo = document.querySelector(elemento);
    titulo.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDelUsuario = parseInt(document.getElementById('valorUsuario').value);

    if (numeroDelUsuario === numeroSecreto) {

        asignarTextoElemento('p', `Acertaste el numero en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    
    } else {
        // El usuario no acerto
        if (numeroDelUsuario > numeroSecreto){
            asignarTextoElemento ('p', 'El numero secreto es menor');
        } else {
            asignarTextoElemento ('p', 'El numero secreto es mayor');
        }

        intentos ++;
        limpiarCaja();
    }
    return
}

function limpiarCaja() {

    document.querySelector('#valorUsuario').value = '';
   
}


function generarNumeroSecreto() {

    let numeroGenerado =  Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(numerosSorteados);

    //Si ya sorteamos todos los numeros

    if (numerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');
    } else {

    //si el numero generado esta incluido en la lista
        if (numerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();

        } else {
            numerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }

    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del numero secreto');
    asignarTextoElemento('p', `Indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}



function reiniciarJuego() {
//limpiar caja
limpiarCaja();
//indicar mensaje de intervalos de numeros
//Generar el numero aleatorio
//Deshabilitar el boton numero intentos
//Inicializar el numero intentos
condicionesIniciales();
document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

condicionesIniciales();



