function somarDoisNumeros(valor1,valor2){
    const resultado= valor1 + valor2; 
    return resultado;
}

function calcularMediaDeDoisNumeros (valor1, valor2){
    //1.somar dois números
    const resultadoSomarDoisNumeros= somarDoisNumeros (valor1,valor2);
    //2.Faz a média dos dois números
    const resultadoMediaDeDoisNumeros= resultadoSomarDoisNumeros/ 2;
    //3. Da o resultado
    return resultadoMediaDeDoisNumeros;
}

module.exports = {
    somarDoisNumeros
}