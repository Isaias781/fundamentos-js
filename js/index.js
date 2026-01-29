function cambiar() {
    const nombre = "isaias";
    alert("ahora desde archivo ${nombre}");
}

const ecma = () => {
    alert("ahora con ecma6", j)
}

var i = 4;
let j = 10;

var i ="4";
console.log("@@@ variables => ", i, j);

//let isInlove = prompt("estas enamorado?");
//console.log("@@@ isInlove =>", isInlove, typeof isInlove);

const suma = () => {
    let valor1 = prompt("ingresa el primer valor");
    let valor2 = prompt("ingresa el segundo valor");
    let suma = Number(valor1) + Number(valor2);
    //perseInt() floatInt()  
    const label = document.getElementById("suma");
    label.textContent = "el resultado es: " + suma;
    console.log("@@@ suma =>", suma);
    if (suma > 100 && suma < 199) {
        console.log("@@@ mayor que 100=>", suma);
    }else if (suma < 100) {
        suma();
    } else if (suma === 200) {
        console.log("@@@ comparando igual a 200 con tipo de variable", suma);
    }
}

