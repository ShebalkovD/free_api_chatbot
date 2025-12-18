// Получить элементы интерфейса со страницы по селектору
const input = document.querySelector('#prompt_input') // Поле ввода
const button = document.querySelector('#send') // Кнопка отправки
const chat_history = document.querySelector('.chat_res') // Окно чата
const heading = document.querySelector('#heading') // Заголовок

// Функция отправлят запрос с текстом пользователя на сервер
const sendMessage = async () => {
    const message = input.value // Получить текст пользователя из поля ввода

    // Добавить параметры для модели к тексту пользователя
    const messageWithOptions = message + 'Дай ответ на русском языке, отформатируй ответ в виде HTML текста, не для консоли'

    // Сформировать тело запроса
    const data = {
        message: messageWithOptions
    }

    input.value = '' // Очистить поле ввода
    chat_history.innerHTML += `<p style="color: orange"><i>${message}</i></p>` // Добавить текст пользователя в окно с чатом
    heading.innerHTML = 'Загрузка...' // Вывести состояние приложения на экран

    // Отправить запрос
    fetch('/api/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data) // Тело запроса
    }).then(res => {
        // При получении ответа
        if (!res.ok) { // Обработать ошибку
            heading.innerHTML = 'Ошибка'
            throw new Error("Ошибка запроса");
        }

        return res.json() // Вернуть ответ в формате JSON
    }).then(data => {
        // Далее
        heading.innerHTML = 'Бот готов к разговору' // Убрать сообщение о загрузке
        chat_history.innerHTML += `<p>${data.message}</p>` // Вывести ответ модели в окно чата
    }).catch(err => {
        // В случае ошибки
        heading.innerHTML = 'Ошибка'
        console.log('Ошибка:', err)
    })
}

button.addEventListener('click', sendMessage) // Вызвать функции при нажатии на кнопку