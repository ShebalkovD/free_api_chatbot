// Подключить необходимые модули
import {OpenRouter} from '@openrouter/sdk'
import { fileURLToPath } from 'url';
import {configDotenv} from 'dotenv'
import express from 'express'
import path from 'path'

// Функция отправляет запрос к модели с сообщением и возвращает ответ
const sendMessage = async (message) => {
    configDotenv() // загрузить переменные окружения
    
    // Инициализация интерфейса для взаимодействия с моделью
    const openRouter = new OpenRouter({
        apiKey: process.env.API_KEY,
    });
        
    // Отправка запроса и получение ответа от модели
    const completion = await openRouter.chat.send({
        model: 'allenai/olmo-3.1-32b-think:free',
        messages: [
            {
                role: 'user',
                content: message,
            },
        ],
        stream: false,
    });	

    const res = completion.choices[0].message.content // Получить текста ответа
    console.log(res) // Вывести текст в консоль
    return res // Вернуть текст обратно в программу
}

const app = express() // инициализация сервера
const PORT = 3000 // Порт локального сервера, на котором стартует приложение

// Получение корнегового пути в приложении
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json()); // Установить, что сервер работает с данными в формате JSON 
app.use(express.static(path.join(__dirname, 'public'))); // Подключить статические файлы из директории public

// Далее идут функции, которые выполняют операции при обращении к определенному адресу (маршруты/роуты)
// Маршрут главной страницы приложения
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html')) // Вернуть пользователю страницу index.html
})

// Маршрут для обращения к модели
app.post('/api/chat', async (req, res) => {
    const { message } = req.body // Получить отправленный пользователем текст

    const botRes = await sendMessage(message) // Отправить запрос модели и получить ответ

    // Вернуть ответ клиенту
    res.json({
        message: botRes
    })
})

// Запустить приложение на указанном порту (локальный сервер)
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`)
})


