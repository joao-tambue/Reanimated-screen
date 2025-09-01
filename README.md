# 🚀 Expo Starter Template

Este repositório serve como **template base** para todos os futuros projetos com [Expo](https://expo.dev/).  
A ideia é evitar ter que configurar um projeto do zero sempre que iniciar algo novo, trazendo já um setup inicial padronizado e pronto para escalar.

---

## 📋 Recursos do Template
- Estrutura inicial pronta para projetos Expo.
- Configuração limpa e organizada.
- Suporte a TypeScript (opcional, se configurado).
- Dependências básicas já instaladas.
- Fácil de clonar e começar novos apps.

---

## ⚙️ Pré-requisitos
Antes de começar, garanta que tem instalado no seu ambiente:
- [Node.js](https://nodejs.org/) (versão recomendada: LTS)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) ou use `npx expo`
- [Git](https://git-scm.com/)

---

## 🚀 Como Usar

### 1. Clonar este repositório
```bash
git clone https://github.com/seu-usuario/expo-starter-template.git
```

### 2. Entrar na pasta
```bash
cd expo-starter-template
```

### 3. Instalar dependências
```bash
npm install
# ou
yarn install
```

### 4. Rodar o projeto
```bash
npx expo start
```

---

## 🆕 Criando um novo projeto a partir do template

Quando quiser iniciar um novo projeto com Expo baseado neste template:

```bash
# Clone o repositório para uma nova pasta
git clone https://github.com/joao-tambue/expo-starter-template.git nome-do-projeto

# Entre na pasta
cd nome-do-projeto

# Remova o histórico do git
rm -rf .git

# Inicie um novo repositório
git init
git add .
git commit -m "Início do novo projeto baseado no template Expo"
```

---

## 📂 Estrutura do Projeto

```
expo-starter-template/
│-- assets/         # Imagens e ícones
│-- app/            # Telas e navegação (caso use Expo Router)
│-- node_modules/   # Dependências (não versionado)
│-- .gitignore      # Arquivos a serem ignorados pelo Git
│-- app.json        # Configuração do Expo
│-- package.json    # Dependências e scripts
│-- tsconfig.json   # Configuração do TypeScript (se ativo)
│-- README.md       # Este arquivo
```

---

## 🛠️ Customização
- Adicione libs que usa com frequência (ex: React Navigation, Axios, Zustand, Tailwind, etc.).
- Configure temas globais (dark/light mode).
- Crie hooks e helpers base que sempre reutiliza.
- Ajuste a estrutura de pastas para se adequar ao seu workflow.

---

## 📜 Licença
Este projeto está sob a licença MIT.  
Sinta-se livre para usar e modificar como quiser.

---

Feito com 💙 usando [Expo](https://expo.dev/).