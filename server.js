const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Servir arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Conexões em tempo real
io.on('connection', (socket) => {
  console.log('👤 Usuário conectado:', socket.id);
  
  // Recebe mensagem do cliente e envia para TODOS
  socket.on('chat message', (msg) => {
    console.log('💬 Mensagem:', msg);
    io.emit('chat message', msg); // Broadcast para todos
  });
  
  // Usuário desconectou
  socket.on('disconnect', () => {
    console.log('👋 Usuário desconectado:', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📱 Abra DUAS abas para testar o chat!`);
});