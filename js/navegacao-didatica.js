// ========================================
// EXEMPLOS: Como navegar entre páginas
// ========================================

// ========================================
// FORMA 1: Usando window.location (mais direto)
// ========================================
function managerBtn_Forma1(){
    var btn = document.querySelector("#btn");
    
    btn.addEventListener("click", function(){
        console.log("Navegando para tags-semanticas.html");
        
        // Vai para outra página
        window.location.href = "tags-semanticas.html";
        
        // Outras opções:
        // window.location = "tags-semanticas.html";
        // window.location.replace("tags-semanticas.html");
    });
}

// ========================================
// FORMA 2: Com confirmação antes de navegar
// ========================================
function managerBtn_Forma2(){
    var btn = document.querySelector("#btn");
    
    btn.addEventListener("click", function(){
        console.log("Botão clicado!");
        
        // Mudar estilo
        this.style.backgroundColor = "blue";
        this.style.color = "white";
        
        // Confirmar antes de navegar
        var confirmacao = confirm("Deseja ir para a página de tags semânticas?");
        
        if(confirmacao){
            window.location.href = "tags-semanticas.html";
        } else {
            console.log("Navegação cancelada");
        }
    });
}

// ========================================
// FORMA 3: Com delay (mostra animação antes)
// ========================================
function managerBtn_Forma3(){
    var btn = document.querySelector("#btn");
    
    btn.addEventListener("click", function(){
        console.log("Botão clicado!");
        
        // Mudar cor para indicar que foi clicado
        this.style.backgroundColor = "green";
        this.style.color = "white";
        this.style.padding = "10px 20px";
        this.textContent = "Carregando...";
        
        // Esperar 2 segundos antes de navegar
        setTimeout(function(){
            window.location.href = "tags-semanticas.html";
        }, 2000);
    });
}

// ========================================
// FORMA 4: Criar múltiplos botões com destinos diferentes
// ========================================
function managerBtn_Forma4(){
    var btnHome = document.querySelector("#btn-home");
    var btnTags = document.querySelector("#btn-tags");
    var btnTimers = document.querySelector("#btn-timers");
    
    // Botão Home
    if(btnHome){
        btnHome.addEventListener("click", function(){
            window.location.href = "home.html";
        });
    }
    
    // Botão Tags
    if(btnTags){
        btnTags.addEventListener("click", function(){
            window.location.href = "tags-semanticas.html";
        });
    }
    
    // Botão Timers
    if(btnTimers){
        btnTimers.addEventListener("click", function(){
            window.location.href = "timers-bootstrap.html";
        });
    }
}

// ========================================
// FORMA 5: Botão com função genérica reutilizável
// ========================================
function criarBotaoNavegavel(seletorBotao, urlDestino){
    var btn = document.querySelector(seletorBotao);
    
    if(btn){
        btn.addEventListener("click", function(){
            console.log("Navegando para: " + urlDestino);
            
            // Efeito visual
            this.style.backgroundColor = "blue";
            this.style.color = "white";
            this.style.padding = "10px 20px";
            this.style.border = "none";
            this.style.borderRadius = "5px";
            this.style.cursor = "pointer";
            
            // Navegar
            window.location.href = urlDestino;
        });
    }
}

// ========================================
// FORMA 6: Com função auxiliar (mais profissional)
// ========================================
function navegarPara(url){
    console.log("Navegando para: " + url);
    window.location.href = url;
}

function managerBtn_Forma6(){
    var btn = document.querySelector("#btn");
    
    btn.addEventListener("click", function(){
        console.log("Botão clicado!");
        this.style.backgroundColor = "blue";
        
        // Chamar função auxiliar
        navegarPara("tags-semanticas.html");
    });
}

// ========================================
// RESUMO: QUAL USAR?
// ========================================
/*
FORMA 1: window.location.href = "url"
- Simples e direto
- Melhor para navegação básica

FORMA 2: Com confirmação
- Quando quer confirmar antes de sair
- Evita cliques acidentais

FORMA 3: Com delay
- Quando quer mostrar animação/feedback
- Melhor UX (user experience)

FORMA 4: Múltiplos botões
- Quando tem vários botões
- Cada um vai para um lugar

FORMA 5: Função genérica
- Reutilizável para vários botões
- Código mais limpo

FORMA 6: Com função auxiliar
- Mais profissional
- Fácil de manter
*/
