const input = document.querySelector('#prompt_input')
const button = document.querySelector('#send')

const sendMessage = async () => {
    const message = input.value
    const data = {
        message: message
    }

    fetch('/api/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    }).then(res => {
        if (!res.ok) {
            throw new Error("Ошибка запроса");
        }
        return res.json()
    }).then(data => {
        console.log(data)
    }).catch(err => {
        console.log('Ошибка:', err)
    })
}

button.addEventListener('click', sendMessage)