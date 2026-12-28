
const themeGreen = document.querySelector('#themeGreen')

themeGreen.addEventListener('click', () => {
    document.body.setAttribute('data-theme', 'verde')

    document.querySelectorAll('.primaryButton01').forEach((img) => img.src = './images/mensagemVerde.png')
    document.querySelectorAll('.secondaryButton01').forEach((img) => img.src = './images/lapisVerde.png')
    document.querySelectorAll('.secondaryButton02').forEach((img) => img.src = './images/coracaoVerde.png')
    document.querySelectorAll('.primaryButton02').forEach((img) => img.src = './images/estrelaVerde.png')

    const lapis = document.querySelector('.lapis')
    lapis.src = './images/lapisThemeVerde.png'

    const polaroid = document.querySelector('.baixo')
    polaroid.src = './images/polaroidThemeVerde.png'

    const caderno = document.querySelector('.caderno')
    caderno.src = './images/cadernoVerde.png'
})

document.querySelector('#themePink').addEventListener('click', () => {
    document.body.removeAttribute('data-theme')
    document.querySelectorAll('.primaryButton01').forEach((img) => img.src = './images/mensagemRosa.png')
    document.querySelectorAll('.secondaryButton01').forEach((img) => img.src = './images/lapisRosa.png')
    document.querySelectorAll('.secondaryButton02').forEach((img) => img.src = './images/coracaoRosa.png')
    document.querySelectorAll('.primaryButton02').forEach((img) => img.src = './images/estrelaRosa.png')

    document.querySelector('.lapis').src = './images/lapis.png'
    document.querySelector('.baixo').src = './images/polaroidBaixo.png'
    document.querySelector('.caderno').src = './images/caderno.png'
})

document.querySelector('#themeViolet').addEventListener('click', () => {
    document.body.setAttribute('data-theme', 'violeta')

    document.querySelectorAll('.primaryButton01').forEach((img) => img.src = './images/mensagemRoxo.png')
    document.querySelectorAll('.secondaryButton01').forEach((img) => img.src = './images/lapisRoxo.png')
    document.querySelectorAll('.secondaryButton02').forEach((img) => img.src = './images/coracaoRoxo.png')
    document.querySelectorAll('.primaryButton02').forEach((img) => img.src = './images/estrelaRoxo.png')

    document.querySelector('.lapis').src = './images/lapisThemeRoxo.png'
    document.querySelector('.baixo').src = './images/polaroidThemeRoxo.png'
    document.querySelector('.caderno').src = './images/cadernoRoxo.png'
})