import {OpenRouter} from '@openrouter/sdk'
import { fileURLToPath } from 'url';
import {configDotenv} from 'dotenv'
import express from 'express'
import path from 'path'

const sendMessage = async (message) => {
    configDotenv() // загрузить переменные окружения
    
    const openRouter = new OpenRouter({
        apiKey: process.env.API_KEY,
    });
        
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

    const res = completion.choices[0].message.content
    console.log(res)
    return res
}

const app = express()
const PORT = 3000

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json()); 
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.post('/api/chat', async (req, res) => {
    const { message } = req.body

    const botRes = await sendMessage(message)
    res.json({
        message: botRes
    })
})

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`)
})


