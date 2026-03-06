const WebSocket = require('ws');
const os = require('os');

const PORT = 3000;
const wss = new WebSocket.Server({ port: PORT });

// Função para pegar o IP local
function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

const localIP = getLocalIP();

console.log('='.repeat(50));
console.log('🚀 Servidor WebSocket iniciado!');
console.log('='.repeat(50));
console.log(`📍 Porta: ${PORT}`);
console.log(`🌐 IP Local: ${localIP}`);
console.log(`\n📱 Use no app: ws://${localIP}:${PORT}`);
console.log('='.repeat(50));
console.log('\n⏳ Aguardando conexões...\n');

let clientCount = 0;

wss.on('connection', (ws, req) => {
  clientCount++;
  const clientId = clientCount;
  const clientIP = req.socket.remoteAddress;
  
  console.log(`✅ Cliente #${clientId} conectado (${clientIP})`);
  
  // Mensagem de boas-vindas
  ws.send(`Bem-vindo ao servidor! Você é o cliente #${clientId}`);
  
  // Enviar hora atual a cada 10 segundos
  const interval = setInterval(() => {
    if (ws.readyState === WebSocket.OPEN) {
      const now = new Date().toLocaleTimeString('pt-BR');
      ws.send(`⏰ Hora do servidor: ${now}`);
    }
  }, 10000);
  
  // Receber mensagens
  ws.on('message', (message) => {
    const msg = message.toString();
    console.log(`📨 Cliente #${clientId}: ${msg}`);
    
    // Echo da mensagem
    ws.send(`Echo: ${msg}`);
    
    // Comandos especiais
    if (msg.toLowerCase() === 'ping') {
      ws.send('🏓 Pong!');
    } else if (msg.toLowerCase() === 'hora') {
      ws.send(`⏰ ${new Date().toLocaleString('pt-BR')}`);
    } else if (msg.toLowerCase() === 'help') {
      ws.send('Comandos disponíveis: ping, hora, help');
    }
  });
  
  // Desconexão
  ws.on('close', () => {
    clearInterval(interval);
    console.log(`❌ Cliente #${clientId} desconectado`);
  });
  
  // Erro
  ws.on('error', (error) => {
    console.log(`⚠️ Erro no cliente #${clientId}:`, error.message);
  });
});

// Tratamento de erros do servidor
wss.on('error', (error) => {
  console.error('❌ Erro no servidor:', error.message);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n🛑 Encerrando servidor...');
  wss.clients.forEach((client) => {
    client.close();
  });
  wss.close(() => {
    console.log('✅ Servidor encerrado');
    process.exit(0);
  });
});
