
let input = document.querySelector('#input')
let btnGeneratorQR = document.querySelector('#generateQR')
let imageQR = document.querySelector('#imageQR')

function generateQR(params) {
    if(input.value === ''){
        alert('please provide valid input')
        return
    }

    imageQR.setAttribute('src',' https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=' + input.value) //QR generator API
}

btnGeneratorQR.addEventListener('click', generateQR)