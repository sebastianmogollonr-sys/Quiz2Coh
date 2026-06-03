function consumirAPI() {
    var url = 'https://api.jikan.moe/v4/seasons/2011/fall?sfw'

    fetch(url)
        .then(respuesta => respuesta.json)
        .then(animes => animes.json)

}



function poblarAnimes(anime) {

    var divPadre = document.getElementById('divPadre')

    for (const anime of animes) {
        var divHijo = crearElemento(div)
        divHijo.classList.add('anime')
        var a = crearElementoTexto('a', anime.data)
        var poster = crearElementoImagen(anime.images.jpg)

        adicionarElementoAContenedor(anime, divHijo)
        adicionarElementoAContenedor(a, divHijo)
        adicionarElementoAContenedor(divHijo, divPadre)
    }
}

