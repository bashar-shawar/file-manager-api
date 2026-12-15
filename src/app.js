import express from 'express'
import filesRoutes from './routes/files.routes.js'
import foldersRoutes from './routes/folders.routes.js'

const app = express()
app.use(express.json())

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'File Manager API is running',
  })
})

app.use('/files', filesRoutes)
app.use('/folders', foldersRoutes)

app.use((error, req, res, next) => {
  console.error('Unhandled error:', error)

  res.status(500).json({
    success: false,
    message: 'Internal server error',
  })
})

export default app
