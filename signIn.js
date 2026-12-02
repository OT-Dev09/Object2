
let userInfo = JSON.parse(localStorage.getItem('Data')) || []
const login = () => {
    let email = document.getElementById('email').value
    let password = document.getElementById('password').value

    if (email == '' || password == '') {
        let errorMsg = document.getElementById('errorMsg')
        errorMsg.innerHTML = `<p>Input are required, Kindly fill up</p>`
        setTimeout(() => {
            errorMsg.innerHTML = ""
        }, 3000);
    } else {
        let user = {
            email,
            password,
        }
        let found = userInfo.find(user => user.email === email && user.password === password)
        if (found) {
            let migrate = document.getElementById('migrate')
            migrate.innerHTML = `<div class="text-center">
            <div class="spinner-border" role="status">
            <span class="visually-hidden">Loading...</span>
            </div>
            </div>`
            setInterval(() => {
                window.location.href = `page.html`
            }, 3000);

        } else {
            let msg = document.getElementById('msg')
            msg.innerHTML = `<p>Invalid Credentials</p>`
            setInterval(() => {
                msg.innerHTML = ''
            }, 3000);
        }
        localStorage.setItem('Data', JSON.stringify(userInfo))


    }
}



