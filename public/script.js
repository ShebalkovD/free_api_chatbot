const input = document.querySelector('#prompt_input')
const button = document.querySelector('#send')
const chat_history = document.querySelector('.chat_res')
const heading = document.querySelector('#heading')

const sendMessage = async () => {
    const message = input.value 
    const messageWithOptions = message + 'Дай ответ на русском языке, отформатируй ответ в виде HTML текста, не для консоли'

    const data = {
        message: messageWithOptions
    }

    input.value = ''
    chat_history.innerHTML += `<p style="color: orange"><i>${message}</i></p>`
    heading.innerHTML = 'Загрузка...'

    fetch('/api/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    }).then(res => {
        if (!res.ok) {
            heading.innerHTML = 'Ошибка'
            throw new Error("Ошибка запроса");
        }
        return res.json()
    }).then(data => {
        heading.innerHTML = 'Бот готов к разговору'
        chat_history.innerHTML += `<p>${data.message}</p>`
    }).catch(err => {
        heading.innerHTML = 'Ошибка'
        console.log('Ошибка:', err)
    })
}

button.addEventListener('click', sendMessage)