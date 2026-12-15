import app from './app.js'

// I'm using a static PORT because the project is small and I'm doing it for educational purpose, not for real production
app.listen(3000, () => {
  console.log('Listening on port 3000')
})
