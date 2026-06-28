document.getElementById('customForm').addEventListener('submit', function(e) {
e.preventDefault();


    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const passwordConfirm = document.getElementById('passwordConfirm');
    const message = document.getElementById('message');
    const successMessage = document.getElementById('successMessage');

    let isValid = true;


    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
    document.querySelectorAll('input, textarea').forEach(el => el.classList.remove('invalid'));
    successMessage.style.display = 'none';


    if (username.value.trim() === '') {
        username.classList.add('invalid');
        document.getElementById('nameError').textContent = "Ім'я не може бути порожнім";
        isValid = false;
    }


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        email.classList.add('invalid');
        document.getElementById('emailError').textContent = 'Введіть правильний формат email';
        isValid = false;
    }

    
    if (password.value.length < 6) {
        password.classList.add('invalid');
        document.getElementById('passwordError').textContent = 'Пароль має бути не менше 6 символів';
        isValid = false;
    }

   
    if (password.value !== passwordConfirm.value) {
        passwordConfirm.classList.add('invalid');
        document.getElementById('confirmError').textContent = 'Паролі не збігаються';
        isValid = false;
    }

  
    if (message.value.trim() === '') {
        message.classList.add('invalid');
        document.getElementById('messageError').textContent = 'Повідомлення не може бути порожнім';
        isValid = false;
    }

 
    if (isValid) {
        successMessage.style.display = 'block'; // Показываем зеленый блок
        document.getElementById('customForm').reset(); // Очищаем форму
    }
});