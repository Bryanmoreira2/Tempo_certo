# ⛅ Tempo Certo

<p align="left">
  <img alt="Expo" src="https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white" />
  <img alt="React Native" src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" />
</p>

Aplicativo mobile desenvolvido com **Expo** e **React Native** para consultar a previsão do tempo atual de qualquer cidade do mundo. Permite buscar pelo nome da cidade ou identificar o clima da sua localização atual através do GPS do dispositivo.

---

## ✨ Funcionalidades

- 🔍 **Busca Dinâmica:** Consulte o clima digitando o nome de qualquer cidade.
- 📍 **Localização Atual (GPS):** Descubra a previsão do tempo onde você está usando o pacote `expo-location`.
- 🌡️ **Dados Detalhados:** Exibe temperatura atual, sensação térmica, umidade, velocidade do vento e condição climática.
- 🛡️ **Tratamento de Erros:** Respostas visuais amigáveis para falhas de rede, cidades não encontradas ou configurações incorretas da API.

## 🚀 Tecnologias e Ferramentas

- **[Expo](https://docs.expo.dev/) (SDK 54) / [React Native](https://reactnative.dev/) (0.81):** Base do desenvolvimento mobile.
- **[Expo Router](https://docs.expo.dev/router/introduction/):** Navegação eficiente baseada em sistema de arquivos.
- **[TypeScript](https://www.typescriptlang.org/):** Tipagem estática para um código mais seguro.
- **[Axios](https://axios-http.com/):** Cliente HTTP para consumo de APIs.
- **[OpenWeatherMap API](https://openweathermap.org/api):** Serviço de dados meteorológicos.
- **[Biome](https://biomejs.dev/):** Ferramenta super rápida para linting e formatação de código.

## 📂 Estrutura do Projeto

A arquitetura do projeto foi pensada para ser escalável e modular:

```text
src/
├── app/            # Rotas da aplicação (Expo Router)
│   ├── _layout.tsx # Layout base (Stack Navigation)
│   ├── index.tsx   # Tela principal (Busca e GPS)
│   └── details.tsx # Tela de detalhes avançados do clima
├── components/     # Componentes de UI reutilizáveis (SearchBar, WeatherCard, etc.)
├── hooks/          # Hooks customizados (ex: useLocation)
├── service/        # Lógica de integração e chamadas para a API (OpenWeatherMap)
├── styles/         # Arquivos de estilização (StyleSheet)
└── types/          # Definições de tipos e interfaces TypeScript
```

## ⚙️ Pré-requisitos

Antes de iniciar, certifique-se de ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (versão 18 ou superior).
- Conta e Chave de API gratuita na plataforma [OpenWeatherMap](https://openweathermap.org/api).
- Aplicativo **[Expo Go](https://expo.dev/go)** instalado no seu dispositivo físico (Android/iOS) **ou** um emulador/simulador configurado no computador.

## 🛠️ Como rodar o projeto localmente

Siga os passos abaixo para executar o app no seu ambiente de desenvolvimento:

### 1. Instalar as dependências

```bash
npm install
```

### 2. Configurar as Variáveis de Ambiente

Crie uma cópia do arquivo de exemplo `.env.example` para `.env` e adicione a sua chave de API:

```bash
# Copie o arquivo de exemplo
cp .env.example .env
```

Abra o arquivo `.env` e configure com as suas credenciais:

```env
EXPO_PUBLIC_CHAVE_API=sua_chave_da_openweathermap_aqui
EXPO_PUBLIC_BASE_URL_API=https://api.openweathermap.org/data/2.5
```

> **Aviso:** O arquivo `.env` é ignorado pelo Git (está no `.gitignore`) por questões de segurança. Use o `.env.example` como base.

### 3. Iniciar o Servidor de Desenvolvimento

```bash
npm start
```

Após rodar o comando, o **Metro Bundler** será iniciado e exibirá um QR Code no terminal.
- **No celular:** Abra o app **Expo Go** e escaneie o QR Code.
- **No Emulador:** Pressione `a` para rodar no Android ou `i` para rodar no iOS (apenas macOS).
- **No Navegador:** Pressione `w` para rodar na versão web.

### Scripts Adicionais disponíveis

| Comando | Descrição |
| --- | --- |
| `npm start` | Inicia o servidor do Expo. |
| `npm run android` | Inicia o servidor e tenta abrir direto em um emulador Android. |
| `npm run ios` | Inicia o servidor e tenta abrir direto em um simulador iOS. |
| `npm run web` | Roda o aplicativo na web (no navegador). |

## 📝 Observações Importantes

- **Alias de Importação:** O projeto utiliza _path mapping_ (`@/*` aponta para a pasta `src/`), o que mantém as importações limpas. Isso está configurado no arquivo `tsconfig.json`.
- **Nova Arquitetura (New Architecture):** A propriedade `newArchEnabled` está ativada no `app.json`, portanto, certifique-se de utilizar a toolchain compatível do Expo SDK.

---
Feito para explorar o ecossistema React Native & Expo 🚀
