function numberTesting(){
    var number = 10;

    console.log("Tipo de dado +Infinity: " + typeof +Infinity);
    console.log("Tipo de dado -Infinity: " + typeof -Infinity);
    console.log("Tipo de dado da variavel number: " + typeof number);
    console.log("NaN (Not a Number): " + NaN);
    console.log("Valor da váriavel number: " + number);
    console.log("Tipo de dado NaN: " + typeof NaN);

    var soma = number + "10";

    console.log(soma);
    console.log(typeof soma);

    var semValorAtribuido = null;
    var variavelCriada;

    console.log(semValorAtribuido);
    console.log(variavelCriada);
}


function dayList (){

    var day = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

    var body = document.getElementsByTagName('body');
    var createUl = document.createElement('ul');
    var pegaUl = document.getElementsByTagName('ul')

    body[0].appendChild(createUl);

    console.log(body[0])

    for(var i = 0; i < day.length; i++){

        var creatLi = document.createElement('li');

        var textoDay = document.createTextNode(day[i]);
        creatLi.appendChild(textoDay);
        createUl.appendChild(creatLi);

        console.log(day[i])
    }

}

function parseNumero(){

    console.log(parseFloat('20.12033'));
    console.log(parseInt('20.12033'));
    console.log(20.12033.toFixed(2));

    console.log(isNaN("Número"));
    console.log(isNaN(20.12033));
    console.log(isNaN("20.12033"));

    console.log("NaN diz 'Not a Number' então se é um texto retorna true porque não é um número, se for um número retorna false porque é um número");
    console.log("O máximo de um valor numérico e o mínimo de um valor numérico:");

    console.log(Number.MAX_VALUE);
    console.log(Number.MIN_VALUE);
}

function funcaoString(){

    var name = "Milo";
    var name1 = "Ivy Santos";

    console.log(name.length);
    console.log(name1.length);

    var name2 = "Sylvie Indrath";

    console.log(name2.indexOf("Indrath"));

    var nomesCompleto = "Milo Santos, Ivy Santos";
    var santos1 = nomesCompleto.indexOf("Santos");
    var santos2 = nomesCompleto.lastIndexOf("Santos");

    console.log("Milo: " + santos1);
    console.log("Ivy: " + santos2);

    var indrath = name2.slice(7, 14);
    console.log(indrath);

    var leywin = name2.replace("Indrath", "Leywin");

    console.log(leywin);

    console.log(leywin.toUpperCase());
    console.log(leywin.toLowerCase());

    var lunaTrim = "          Luna           ";
    var trimL = lunaTrim.trim();
    console.log(lunaTrim);
    console.log(trimL);

    var nomes = "Milo, Ivy, Silvy, Luna";
    var splitNomes = nomes.split(", ");
    console.log(splitNomes);

}

function arrRay(){

    var ar = ["Milo", "Ivy", "Silvy", "Luna"];

    console.log(ar.length);
    console.log(ar);
    ar.push("Santos");
    console.log(ar);
    ar.pop("Santos");
    console.log(ar);
    ar.unshift("Santos");
    console.log(ar);
    ar.shift("Santos");
    console.log(ar);
    console.log(ar[ar.length - 1]);
    console.log(Array.isArray(4));
    console.log(Array.isArray(ar));

    console.log("==================================================");

    ar.splice(2, 0, "Indrath");
    console.log(ar)
    ar.splice(2, 1);
    console.log(ar)
    var j = ar.join(", ");
    console.log(j);
    console.log(ar.reverse());

}

function objeto(){

    var mulher = {
        nome: "Ivy",
        idade: 18,
        gosto: function(){
            console.log("gosta de café");
        },
        ola: function(){
            console.log("Olá " + this.nome);
        },
        BoasVindas: function(){
            return "Sr. " + this.nome;
        }

    }

    console.log(mulher.nome);
    mulher.gosto();
    mulher.ola();
    var boa = mulher.BoasVindas()
    console.log("Boas Vindas " + boa);
}


function managerTags(){

    var title = document.querySelector(".title");
    var header = document.querySelector(".header");
    var h2 = document.querySelector(".subtitle");
    var pHeader = document.createElement("p");
    var textP = document.createTextNode("Parágrafo no Header");

    pHeader.appendChild(textP);
    header.appendChild(pHeader);

    console.log(header);

    
    title.textContent = "Título H1"; // O padrão para adicionar texto é textContent porém tbm pode usar innerHTML;
    h2.innerHTML = "Subtítulo H2";

    // Removendo o item 

    var container = document.createElement("div");
    var body = document.querySelector("body");
    var span = document.createElement("span");
    container.classList = "container";
    

    body.appendChild(container); // Adiciona o Container em Body
    container.appendChild(span); // Adiciona o span em Container

    var spanContainer = document.querySelector("div span");

    container.removeChild(spanContainer); // Remove o span do container
    console.log(container);

    // insertBefore

    var footer = document.createElement("footer");
    var pFooter = document.createElement("p");
    var h2Footer = document.createElement("h2");

    footer.classList = "Footer"
    h2Footer.classList = "h2-Title-Footer";

    body.appendChild(footer);
    footer.appendChild(pFooter);

    var footerP = document.querySelector(".Footer p");

    footer.insertBefore(h2Footer, footerP)

    console.log(footer);

    // Trocando tags

    var h3 = document.createElement("h3");

    h3.classList = "H3";

    var textH3 = document.createTextNode(" Texto do H3 ");

    h3.appendChild(textH3);

    var pai = title.parentNode;

    pai.replaceChild(h3, title);

    console.log(h3);

}

function managerTagsAtt(){

    var title = document.querySelector(".title");
    var img = document.createElement("img");
    var body = document.querySelector("body");

    img.setAttribute("src", "luna-image-grok.jpeg");
    img.setAttribute("class", "luna-image-grok");
    title.setAttribute("id", "meu-titulo");

    body.appendChild(img);
    console.log(img);

    title.removeAttribute("class");
    console.log(title);

}

function chamadDeBacks(){

    function callback(number){

        console.log("Seu resultado: " + number);

    }

    function pitagoras(h, b, call){
        var c = Math.sqrt(h**2 + b**2);
        call(c);
    }

    function quadrado(x, y, call){
        var baseXaltura = x * y;
        call(baseXaltura);
    }

    quadrado(2.87, 4.75, callback);
    pitagoras(3, 4, callback);

}

function timeS(){

    let idade = 16;

    var setTiempoMuerto = setTimeout(function(){

        console.log("Console dentro do timeOut");

    }, 3000);

    console.log("Console fora do timeOut");

    var setIntervalo = setInterval(function(){

        idade++;
        console.log("idade: " + idade);

        if(idade == 18){
            clearInterval(setIntervalo);
            console.log("Você é maior de idade, os timers foram cancelados");
        }


    }, 2000);

    console.log("Console fora do setInteval"); 
    
}

function testeOnload(){

    window.onload = function(){

        console.log("Página carregada com sucesso!");

    }
    
    console.log("Script carregado");
}

function managerBtn(){

    var btn = document.querySelector("#btn");
    var btnTimersBootstrap = document.querySelector("#btn-timers-bootstrap");
    var btnTimersDidatico = document.querySelector("#btn-timers-didatico");
    var btnNavegacao = document.querySelector("#btn-navegacao");
    var btnEventos = document.querySelector("#btn-eventos");

    // Botão para ir às tags semânticas
    btn.addEventListener("click", function(){
        console.log("Navegando para tags-semanticas.html");
        
        // Estilo visual
        this.style.backgroundColor = "blue";
        this.style.color = "white";
        this.style.padding = "10px 20px";
        this.style.border = "none";
        this.style.borderRadius = "5px";
        this.style.cursor = "pointer";
        
        // Navegar para a outra página
        window.location.href = "tags-semanticas.html";
    });
    
    // Botão para ir aos timers (Bootstrap)
    btnTimersBootstrap.addEventListener("click", function(){
        console.log("Navegando para timers-bootstrap.html");
        
        this.style.backgroundColor = "green";
        this.style.color = "white";
        this.style.padding = "10px 20px";
        this.style.border = "none";
        this.style.borderRadius = "5px";
        this.style.cursor = "pointer";
        
        // Navegar para a página de timers
        window.location.href = "timers-bootstrap.html";
    });
    
    // Botão para ir aos timers (Didático)
    btnTimersDidatico.addEventListener("click", function(){
        console.log("Navegando para timers-didatico.html");
        
        this.style.backgroundColor = "#0dcaf0";
        this.style.color = "white";
        this.style.padding = "10px 20px";
        this.style.border = "none";
        this.style.borderRadius = "5px";
        this.style.cursor = "pointer";
        
        // Navegar para a página de timers didáticos
        window.location.href = "timers-didatico.html";
    });
    
    // Botão para ir à navegação
    btnNavegacao.addEventListener("click", function(){
        console.log("Navegando para navegacao.html");
        
        this.style.backgroundColor = "#6c757d";
        this.style.color = "white";
        this.style.padding = "10px 20px";
        this.style.border = "none";
        this.style.borderRadius = "5px";
        this.style.cursor = "pointer";
        
        // Navegar para a página de navegação
        window.location.href = "navegacao.html";
    });
    
    // Botão para ir aos eventos
    btnEventos.addEventListener("click", function(){
        console.log("Navegando para eventos.html");
        
        this.style.backgroundColor = "#ff9800";
        this.style.color = "white";
        this.style.padding = "10px 20px";
        this.style.border = "none";
        this.style.borderRadius = "5px";
        this.style.cursor = "pointer";
        
        // Navegar para a página de eventos
        window.location.href = "eventos.html";
    });
}

function managerBtn_Forma1(){

    var h3Article = document.querySelector(".h3-article");
    var pArticle = document.querySelector(".p-article");

    h3Article.addEventListener("click", function(){
        alert("Você clicou no título!");

        this.style.backgroundColor = "orange";
        this.style.color = "white";
        this.style.padding = "10px 20px";
        this.style.border = "none";
        this.style.borderRadius = "5px";
        this.style.cursor = "pointer";

        pArticle.textContent = "VOID!";

        if(pArticle.textContent === "VOID!"){
            pArticle.addEventListener("dblclick", function(){
                alert("Você deu um duplo clique no parágrafo VOID!");
                this.style.color = "red";
                this.style.fontWeight = "bold";
                this.style.cursor = "pointer";
            });
        }

    });

    pArticle.addEventListener("mouseover", function(){

        this.textContent = "Ops!";

        if(this.textContent === "Ops!"){
            this.addEventListener("mouseout", function(){
                this.textContent = "Escolha um tópico para estudar:";
            });
        }

    });

    document.addEventListener("keydown", function(event){
        if(event.key === "Control"){
            alert("Você pressionou a tecla Control!");
        }
    });

    document.addEventListener("keyup", function(event){
        if(event.key === "Enter"){
            alert("Você pressionou a tecla Enter!");
        }
    });

}

// dayList();
// numberTesting();
// parseNumero();
// funcaoString();
// arrRay();
// objeto()
// managerTags();
// managerTagsAtt();
// chamadDeBacks();
// timeS();
// testeOnload();
managerBtn();
managerBtn_Forma1();