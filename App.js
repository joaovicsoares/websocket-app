import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, StatusBar } from 'react-native';

export default function App() {
  const [wsUrl, setWsUrl] = useState('ws://172.25.32.1:3000');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const ws = useRef(null);

  const connect = () => {
    const validation = validateUrl(wsUrl);
    if (validation) {
      addMessage(`❌ ${validation}`, 'error');
      return;
    }

    try {
      addMessage(`🔄 Tentando conectar em: ${wsUrl}`, 'system');
      addMessage(`💡 Certifique-se que o servidor está rodando`, 'system');
      
      ws.current = new WebSocket(wsUrl);

      // Timeout de 10 segundos
      const timeout = setTimeout(() => {
        if (ws.current && ws.current.readyState !== WebSocket.OPEN) {
          addMessage('⏱️ Timeout: Servidor não respondeu em 10s', 'error');
          addMessage('💡 Verifique: 1) Servidor rodando 2) IP correto 3) Firewall', 'system');
          ws.current.close();
        }
      }, 10000);

      ws.current.onopen = () => {
        clearTimeout(timeout);
        setIsConnected(true);
        addMessage('✅ Conectado ao servidor', 'system');
      };

      ws.current.onmessage = (e) => {
        addMessage(e.data, 'received');
      };

      ws.current.onerror = (e) => {
        clearTimeout(timeout);
        const errorMsg = e.message || 'Erro de conexão';
        addMessage(`❌ Erro: ${errorMsg}`, 'error');
        addMessage('💡 Possíveis causas: servidor offline, IP errado, firewall', 'system');
        console.log('WebSocket error:', e);
      };

      ws.current.onclose = (e) => {
        clearTimeout(timeout);
        setIsConnected(false);
        const reason = e.reason || 'Sem motivo';
        const code = e.code || 'Sem código';
        addMessage(`🔌 Desconectado (${code}: ${reason})`, 'system');
        console.log('WebSocket closed:', e);
      };
    } catch (error) {
      const errorMsg = error.message || error.toString() || 'Erro desconhecido';
      addMessage(`❌ Erro ao conectar: ${errorMsg}`, 'error');
      console.log('Connection error:', error);
    }
  };

  const validateUrl = (url) => {
    if (!url || url.trim() === '') {
      return 'URL não pode estar vazia';
    }
    if (!url.startsWith('ws://') && !url.startsWith('wss://')) {
      return 'URL deve começar com ws:// ou wss://';
    }
    if (!url.includes(':')) {
      return 'URL deve incluir porta (ex: ws://192.168.1.100:8080)';
    }
    return null;
  };

  const disconnect = () => {
    if (ws.current) {
      ws.current.close();
    }
  };

  const sendMessage = () => {
    if (ws.current && isConnected && message.trim()) {
      ws.current.send(message);
      addMessage(message, 'sent');
      setMessage('');
    }
  };

  const addMessage = (text, type) => {
    const timestamp = new Date().toLocaleTimeString();
    setMessages(prev => [...prev, { text, type, timestamp }]);
  };

  useEffect(() => {
    return () => {
      if (ws.current) {
        ws.current.close();
      }
    };
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <Text style={styles.title}>WebSocket App</Text>
        <View style={[styles.statusIndicator, isConnected && styles.statusConnected]} />
      </View>

      <View style={styles.connectionSection}>
        <TextInput
          style={styles.input}
          value={wsUrl}
          onChangeText={setWsUrl}
          placeholder="ws://servidor:porta"
          placeholderTextColor="#999"
          editable={!isConnected}
        />
        <TouchableOpacity
          style={[styles.button, isConnected && styles.buttonDisconnect]}
          onPress={isConnected ? disconnect : connect}
        >
          <Text style={styles.buttonText}>
            {isConnected ? 'Desconectar' : 'Conectar'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.messagesContainer}>
        {messages.map((msg, index) => (
          <View key={index} style={[styles.messageBox, styles[`message_${msg.type}`]]}>
            <Text style={styles.messageTime}>{msg.timestamp}</Text>
            <Text style={styles.messageText}>{msg.text}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.sendSection}>
        <TextInput
          style={styles.messageInput}
          value={message}
          onChangeText={setMessage}
          placeholder="Digite sua mensagem..."
          placeholderTextColor="#999"
          editable={isConnected}
        />
        <TouchableOpacity
          style={[styles.sendButton, !isConnected && styles.buttonDisabled]}
          onPress={sendMessage}
          disabled={!isConnected}
        >
          <Text style={styles.buttonText}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    paddingTop: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#2a2a2a',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ff4444',
  },
  statusConnected: {
    backgroundColor: '#44ff44',
  },
  connectionSection: {
    padding: 20,
    backgroundColor: '#2a2a2a',
    borderBottomWidth: 1,
    borderBottomColor: '#444',
  },
  input: {
    backgroundColor: '#333',
    color: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    fontSize: 14,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisconnect: {
    backgroundColor: '#f44336',
  },
  buttonDisabled: {
    backgroundColor: '#555',
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  messagesContainer: {
    flex: 1,
    padding: 15,
  },
  messageBox: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  message_system: {
    backgroundColor: '#2196F3',
  },
  message_received: {
    backgroundColor: '#4CAF50',
  },
  message_sent: {
    backgroundColor: '#555',
    alignSelf: 'flex-end',
  },
  message_error: {
    backgroundColor: '#f44336',
  },
  messageTime: {
    color: '#fff',
    fontSize: 10,
    opacity: 0.7,
    marginBottom: 4,
  },
  messageText: {
    color: '#fff',
    fontSize: 14,
  },
  sendSection: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#2a2a2a',
    borderTopWidth: 1,
    borderTopColor: '#444',
  },
  messageInput: {
    flex: 1,
    backgroundColor: '#333',
    color: '#fff',
    padding: 12,
    borderRadius: 8,
    marginRight: 10,
    fontSize: 14,
  },
  sendButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 20,
    borderRadius: 8,
    justifyContent: 'center',
  },
});
