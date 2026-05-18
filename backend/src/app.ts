import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

import authRoutes from './routes/auth.routes'
import leadRoutes from './routes/lead.routes'

dotenv.config()

const app = express()

app.use(
  cors({
    origin: '*',
    credentials: true,
  })
)

app.use(express.json())

app.get('/', (_, res) => {
  res.send('API Running...')
})

app.use('/api/auth', authRoutes)

app.use('/api/leads', leadRoutes)

export default app