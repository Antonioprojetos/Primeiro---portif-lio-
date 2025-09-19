// alert (" Bem vindo !")
let imagens = document.querySelectorAll('.imagemCarrossel')

let imagemPrincipal = document.querySelector('#imagemPrincipal')

imagens .forEach(( imagem)=>{

    imagem.addEventListener("click", (event)=>{

         imagemPrincipal.src = event.target.src
    })
})                                                                                                                                                                                                                                   