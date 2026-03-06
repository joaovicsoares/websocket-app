# WebSocket App

App React Native com Expo que conecta a um servidor WebSocket.

## Funcionalidades

- Conectar/desconectar de um servidor WebSocket
- Enviar mensagens para o servidor
- Receber e exibir mensagens do servidor
- Histórico de mensagens com timestamp
- Indicador visual de conexão

## Como usar

1. Instalar dependências:
```bash
cd websocket-app
npm install
```

2. Instalar EAS CLI:
```bash
npm install -g eas-cli
```

3. Fazer login no Expo (crie conta gratuita se não tiver):
```bash
eas login
```

4. Gerar APK local:
```bash
eas build --platform android --local --profile preview
```

O APK será gerado na pasta do projeto. Transfira para o celular e instale.

## Alternativa: Build direto no celular via USB

Se tiver Android Studio instalado:

1. Conecte o celular via USB com depuração USB ativada
2. Execute:
```bash
npx expo run:android
```

Isso compila e instala direto no celular.

## Testar o WebSocket

Um servidor de teste já está incluído na pasta `server/`.

1. Instalar dependências do servidor:
```bash
cd server
npm install
```

2. Iniciar o servidor:
```bash
npm start
```

O servidor vai mostrar o IP que você deve usar no app, algo como:
```
📱 Use no app: ws://192.168.1.100:8080
```

3. No app mobile, cole esse endereço e clique em "Conectar"

### Comandos especiais do servidor:
- `ping` - Responde com "Pong!"
- `hora` - Retorna data/hora atual
- `help` - Lista comandos disponíveis

O servidor também envia a hora automaticamente a cada 10 segundos.
