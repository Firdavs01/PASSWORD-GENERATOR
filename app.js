"use strict"

const pasLengthElement = document.querySelector('#length')
const inpElement = document.querySelector('#password')

const uppercaseInput = document.querySelector("#uppercase")
const lowerCaseInput = document.querySelector('#lowercase')
const numbersInput = document.querySelector('#numbers')
const symbolInput = document.querySelector('#symbols')

const generateBtn = document.querySelector('#generateBtn')
const copyBtn = document.querySelector('#copyBtn')

const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const lowercase = 'abcdefghijklmnopqrstuvwxyz'
const numbers = '0123456789'
const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?'

function generatePassword() {
    let pasLength = +pasLengthElement.value
    let password = ''
    let allChars = ''

    if (uppercaseInput.checked) {
        allChars += uppercase
    } 
    if (lowerCaseInput.checked) {
        allChars += lowercase
    }
    if (numbersInput.checked) {
        allChars += numbers
    }
    if (symbolInput.checked) {
        allChars += symbols
    } 

    if (allChars === '') {
        alert("Fuck off my dear user") // надеюсь так приличнее)
        return
    }

    for (let i = 0; i < pasLength; i++) {
        const randomIndex = Math.floor(Math.random() * allChars.length)
        password += allChars[randomIndex]
    }

    inpElement.value = password
}

function copyPassword() {
    navigator.clipboard.writeText(inpElement.value)
    alert("Скопировано!")
}

generateBtn.addEventListener("click", generatePassword)
copyBtn.addEventListener("click", copyPassword)git add README.md