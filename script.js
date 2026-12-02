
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
        }, 3000);
    } else {
        let user = {
            firstName,
            lastName,
            email,
            password,
        }
        const found = userInfo.find(user => user.email === email)
        if (found) {
            let error = document.getElementById('error')
            error.innerHTML = `<p>Email Already Existed, Please Sign-Up </p>`
            setInterval(() => {
                window.location.href = `index.html`
            }, 2000);
        } else {

            userInfo.push(user)
            localStorage.setItem('Data', JSON.stringify(userInfo))
        }
        let migrate = document.getElementById('migrate')
        migrate.innerHTML = `<div class="text-center">
        <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
        </div>
        </div>`

        setInterval(() => {
            window.location.href = 'signIn.html'
        }, 3000);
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
        <div class="card-body"> <h4 class="card-title text-white text-center"> ${index + 1}</h4><p class="card-text text-white text-center my-2">${element.firstName}</p> <p class="card-text text-white text-center my-2">${element.lastName}</p> <button onclick="deleteItem(${[index]})">delete</button></div></div>`
    }
}

const deleteItem = (index) => {
    let check = confirm('are you sure you want to delete?')
    if (check) {
        userInfo.splice(index, 1)
        localStorage.setItem('Data', JSON.stringify(userInfo))
        displayUser()
    } else {
        displayUser()
    }
}