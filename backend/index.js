const express = require('express')
const app = express()
const http = require('http')
const port = 3000

const server = http.createServer(app)
const { Server } = require('socket.io')
const io = new Server(server)
app.get('/',(req,res)=>{
  res.sendFile(__dirname + '/public/index.html')
})

io.on('connection',(socket) =>{
  console.log('a user connected')

  socket.on('messages',(msg) =>{
    socket.broadcast.emit('msg',msg)
    console.log(`Reading out message ${msg} from server`)
  })
  socket.on('disconnect', () => {
    console.log('a user disconnect')
  })
})

server.listen(port,() =>{
  console.log(`Server listens on port ${port}`)
})