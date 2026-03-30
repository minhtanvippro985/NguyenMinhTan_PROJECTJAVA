
    let loginForm = document.querySelector('form');
    let emailInput = document.getElementById('email-input');
    let passwordInput = document.getElementById('password-input');
    let errorMsg = document.getElementById('error-msg');

  
    function hideError(){
        errorMsg.style.display = 'none'; 
    };
    emailInput.addEventListener('input', hideError);
    passwordInput.addEventListener('input', hideError);
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        let storedUsers = JSON.parse(localStorage.getItem('users')) || [];
        let email = emailInput.value;
        let password = passwordInput.value;

        let userFound = storedUsers.find(user => user.email === email && user.password === password);
        if (userFound) {
          
            errorMsg.style.display = 'none';
            localStorage.setItem('currentUser', JSON.stringify(userFound));
            
            window.location.href = '/index.html'; 
        } else {
           
            errorMsg.style.display = 'block';   
            passwordInput.value = '';
        }
    });
