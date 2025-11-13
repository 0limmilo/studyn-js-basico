// ========================================
// EXEMPLOS DIDÁTICOS: setInterval e setTimeout
// ========================================

console.log("=== EXEMPLO 1: setTimeout básico ===");
// Executa UMA VEZ após 2 segundos
setTimeout(function() {
    console.log("Executei após 2 segundos");
}, 2000);

console.log("Essa mensagem aparece primeiro (sem esperar)");

// ========================================

console.log("\n=== EXEMPLO 2: setInterval básico ===");
// Executa REPETIDAMENTE a cada 1 segundo
var contador = 0;
var intervalo1 = setInterval(function() {
    contador++;
    console.log("Contagem: " + contador);
}, 1000);

// Para após 5 segundos (parar o intervalo)
setTimeout(function() {
    clearInterval(intervalo1);
    console.log("Intervalo 1 foi PARADO!");
}, 5000);

// ========================================

console.log("\n=== EXEMPLO 3: setInterval com condição DENTRO ===");
// FORMA CORRETA: verificar condição DENTRO do callback
var idade = 16;
var intervalo2 = setInterval(function() {
    idade++;
    console.log("Idade agora é: " + idade);
    
    // Verificar DENTRO do intervalo
    if (idade === 18) {
        clearInterval(intervalo2);
        console.log("✓ Parou! Agora é maior de idade!");
    }
}, 1000);

// ========================================

console.log("\n=== EXEMPLO 4: Parar intervalo com botão (simulado) ===");
var intervalo3 = setInterval(function() {
    console.log("Tick... (intervalo 3)");
}, 1000);

// Simular clique em botão após 3 segundos
setTimeout(function() {
    clearInterval(intervalo3);
    console.log("✓ Intervalo 3 parou (como se clicasse num botão)");
}, 3000);

// ========================================

console.log("\n=== EXEMPLO 5: setTimeout encadeado (melhor que setInterval) ===");
var numero = 0;
function contagemRecursiva() {
    numero++;
    console.log("Número: " + numero);
    
    // Parar quando chegar em 5
    if (numero < 5) {
        setTimeout(contagemRecursiva, 1000);
    } else {
        console.log("✓ Contagem terminada!");
    }
}
contagemRecursiva();

// ========================================

console.log("\n=== EXEMPLO 6: Função auxiliar para controlar timers ===");
function criarIntervaloComLimite(funcao, tempo, maxVezes) {
    var vezes = 0;
    var id = setInterval(function() {
        funcao();
        vezes++;
        
        if (vezes >= maxVezes) {
            clearInterval(id);
            console.log("✓ Atingiu o limite de " + maxVezes + " execuções");
        }
    }, tempo);
    
    return id; // Retorna o ID em caso de precisar parar antes
}

// Usar a função
var intervalo4 = criarIntervaloComLimite(function() {
    console.log("Executando função com limite...");
}, 1500, 4);

// ========================================

console.log("\n=== EXEMPLO 7: Parar TODOS os timers (não recomendado) ===");
// Guardar IDs dos timers
var todosOsIds = [];

for (let i = 0; i < 3; i++) {
    var id = setInterval(function() {
        console.log("Timer " + i);
    }, 2000);
    todosOsIds.push(id);
}

// Parar todos
setTimeout(function() {
    todosOsIds.forEach(function(id) {
        clearInterval(id);
    });
    console.log("✓ Todos os timers foram parados!");
}, 6000);

// ========================================

console.log("\n=== RESUMO ===");
console.log("setTimeout: executa UMA VEZ após um tempo");
console.log("setInterval: executa REPETIDAMENTE a cada tempo");
console.log("clearInterval: PARA um intervalo");
console.log("clearTimeout: PARA um timeout");
console.log("");
console.log("IMPORTANTE: Guardar o ID retornado para depois parar!");
console.log("var id = setInterval(funcao, tempo);");
console.log("clearInterval(id); // para o intervalo");
