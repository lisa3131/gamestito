// Crie 3 constantes para o controle do menu hamburger
const hamburger = document.getElementById("hamburger");
const sideMenu = document.getElementById("sideMenu");
const overlay = document.getElementById("overlay");

hamburger.addEventListener('click', () => {
    sideMenu.classList.toggle('active');
    overlay.classList.toggle('active');
    // Alterar o estado do ícone
    hamburger.classList.toggle("open");
});

overlay.addEventListener('click', () =>{
    sideMenu.classList.remove('active');
    overlay.classList.remove('active');
    // Alterar o estado do ícone
    hamburger.classList.remove('open');
});

//banner rotativo 
const nextBnt = document.getElementById("nextBnt");
const prevBnt = document.getElementById("prevBnt");
const bannerImages = document.getElementById("bannerImages");
const bannerTitle = document.getElementById("bannerTitle");
const bannerText = document.getElementById("bannerText");
const bannerButtonText = document.getElementById("bannerButtonText");

// índice da imagem atual
let currentImageIndex = 0;

// Array de dados associados as imagens do banner
//imagem, titulo e texto
const bannerData=[
    { 
        background: "url('img/banner01.jpg')",
        title: "Bem-vindo a Games Tito",
        text: "Descubra os melhores jogos aqui.",
        button: "teste 1 "
    },
    { 
        background: "url('img/banner2.jpg')",
        title: "Jogue com os melhor",
        text: "Explore a coleção de jogos que preparamos para você.",
        button: "teste 2 "
    },
    { 
        background: "url('img/banner3.jpg')",
        title: "Assine e ganhe beneficios",
        text: "assine e tenha acesso a jogos exclusivos",
        button: "teste 3 "
    },
    {
        background: "url('img/banner4.png')",
        title: "aventura sem fim",
        text: "novos jogos,novos desafios. NÃO PERCA!",
        button: "teste 4 "
    }
];




//função para exibir a imagem de fundo, titulo e texto
function showImage (index){
    //verificando se o caminho da imagem esta correto
    console.log("Alterando para o índide: ", index , " com fundo: ",
         bannerData[index].background);

    //altera o background da div 'bannerImages'
    bannerImages.style.backgroundImage = bannerData[index].background;

    //alterando o titulo e o texto
    bannerTitle.textContent = bannerData[index].title;
    bannerText.textContent = bannerData[index].text;
    bannerButtonText.textContent = bannerData[index].button;

}

//Navegação entre as imagens
//navegar para a apróxima imagem
nextBnt.addEventListener('click', () => {
    //loop no final
    currentImageIndex = (currentImageIndex + 1) % bannerData.length;
    showImage(currentImageIndex);
});
//navegar para a imagem anterior 
prevBnt.addEventListener('click', () => {
    //loop no começo
    currentImageIndex = (currentImageIndex - 1 + bannerData.length) % bannerData.length;
    showImage(currentImageIndex);
});

//Inicia com a primeira imagem visível
showImage(currentImageIndex);



