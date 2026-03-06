# Instruções para Build do APK

## Problema encontrado
O `npx expo run:android` está falhando porque o JAVA_HOME não está configurado corretamente.

## Solução: Use EAS Build Local

### Passo 1: Login no Expo
```bash
eas login
```
Se não tiver conta, crie uma gratuita em: https://expo.dev/signup

### Passo 2: Configurar o projeto
```bash
eas build:configure
```

### Passo 3: Build local do APK
```bash
eas build --platform android --local --profile preview
```

Isso vai:
- Baixar as dependências necessárias
- Compilar o app
- Gerar o APK na pasta do projeto

O APK gerado terá um nome tipo: `build-XXXXXXXXXX.apk`

### Passo 4: Instalar no celular
Transfira o APK para o celular e instale.

---

## Alternativa: Corrigir JAVA_HOME (mais trabalhoso)

Se preferir usar `npx expo run:android`, você precisa:

1. Verificar onde o Java está instalado:
```bash
where java
```

2. Configurar JAVA_HOME (exemplo):
```bash
setx JAVA_HOME "C:\Program Files\Java\jdk-18.0.2.1"
```

3. Adicionar ao PATH:
```bash
setx PATH "%PATH%;%JAVA_HOME%\bin"
```

4. Reiniciar o terminal e tentar novamente:
```bash
npx expo run:android
```

---

## Recomendação
Use o EAS Build local - é mais confiável e não depende de configurações do sistema.
