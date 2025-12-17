import {OpenRouter} from '@openrouter/sdk'
import {configDotenv} from 'dotenv'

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

import express from 'express'
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/api/chat', async (req, res) => {
    res.send(await sendMessage('расскажи анекдот'))
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})


