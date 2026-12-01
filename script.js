
let userInfo = JSON.parse(localStorage.getItem('Data')) || []
const signUp = () => {
    let firstName = document.getElementById('firstName').value
    let lastName = document.getElementById('lastName').value
    let email = document.getElementById('email').value
    let password = document.getElementById('password').value

    if (firstName == '' || lastName == '' || email == '' || password == '') {
        let errorMsg = document.getElementById('errorMsg')
        errorMsg.innerHTML = `<p>All input are required, Kindly fill up</p>`
        setTimeout(() => {
            errorMsg.innerHTML = ""
        },3000);
    }else{
        let user = {
            firstName,
            lastName,
            email,
            password,
        }
        userInfo.push(user)
        localStorage.setItem('Data', JSON.stringify(userInfo))        
    }
    displayUser()
    document.getElementById('firstName').value = ''
    document.getElementById('lastName').value = ""
    document.getElementById('email').value = ""
    document.getElementById('password').value = ""
}

const displayUser = () => {
    let displayArea = document.getElementById('display')
    document.getElementById('display').innerHTML = ''
    for (let index = 0; index < userInfo.length; index++) {
        const element = userInfo[index];
        document.getElementById('display').innerHTML += `<div class="card mt-4 w-50 bg-dark mx-auto border-sm">
        <div class="card-body"><h4 class="color-success card-title text-white text-center my-2> ${index + 1}</h4><p class="card-text text-white text-center my-2">${element.firstName}</p><p>${element.lastName}</p></div></div>`
    }
}