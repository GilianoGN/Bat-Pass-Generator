# 🦇 Bat-Pass-Generator

## 📝 Descrição do Projeto

O **Bat-Pass-Generator** é uma aplicação mobile desenvolvida em React Native e TypeScript que permite aos usuários gerar senhas fortes e seguras de forma rápida e intuitiva. O aplicativo se destaca pela capacidade de customizar o comprimento da senha e pela garantia de que a senha gerada sempre incluirá uma combinação de letras maiúsculas, minúsculas, números e símbolos, aumentando sua robustez.

A arquitetura do projeto foi pensada para ser modular e de fácil manutenção, seguindo boas práticas como a separação de responsabilidades (SOLID) e o gerenciamento de estado de forma centralizada no componente principal (`Home`).

## ✨ Funcionalidades

- **Geração de Senha Segura**: A senha é gerada com um algoritmo que garante a inclusão de caracteres de todos os tipos (maiúsculas, minúsculas, números e símbolos).
- **Customização do Comprimento**: Botões estilizados permitem ao usuário selecionar o comprimento da senha (4, 6, 8, 10 ou 12 caracteres).
- **Cópia para a Área de Transferência**: Com um único clique, o usuário pode copiar a senha gerada para a área de transferência do dispositivo.
- **Interface Intuitiva**: O layout foi projetado para ser simples e fácil de usar, com um tema inspirado no universo do Batman.
- **Modo Dinâmico**: A interface muda de cor dinamicamente, oferecendo um feedback visual ao usuário.

## 🚀 Tecnologias Utilizadas

- **[React Native](https://reactnative.dev/)**: Framework para desenvolvimento de aplicativos móveis.
- **[TypeScript](https://www.typescriptlang.org/)**: Linguagem de programação que adiciona tipagem estática ao JavaScript.
- **[Expo](https://expo.dev/)**: Conjunto de ferramentas e serviços para construir aplicativos React Native.
- **[Expo Clipboard](https://docs.expo.dev/versions/latest/sdk/clipboard/)**: API para interagir com a área de transferência do dispositivo.

## 📁 Estrutura do Projeto

A arquitetura do projeto é organizada da seguinte forma:
```
Bat-Pass-Generator/
├── assets/                  # Imagens e ícones do aplicativo
├── src/
│   ├── components/          # Componentes de UI reutilizáveis (botões, logo, input)
│   │   ├── batbarbutton/
│   │   ├── batbutton/
│   │   ├── batlogo/
│   │   └── battextinput/
│   ├── screens/             # Telas principais da aplicação
│   │   └── home/
│   ├── services/            # Lógica de negócio desacoplada (geração de senha)
│   │   └── passwordService.ts
│   └── styles/              # Estilos globais e de componentes
│       └── style.tsx
├── App.tsx                  # Componente raiz da aplicação
├── index.d.ts               # Definições de tipo para módulos (ex: imagens)
└── package.json             # Dependências e scripts do projeto
```

## ⚙️ Instalação e Execução

Para rodar o projeto em seu ambiente local, siga os passos abaixo:

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/GilianoGN/Bat-Pass-Generator.git](https://github.com/GilianoGN/Bat-Pass-Generator.git)
    cd Bat-Pass-Generator
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    # ou yarn install
    ```

3.  **Execute o aplicativo:**
    ```bash
    npx expo start
    ```

4.  Escaneie o QR code com o aplicativo **[Expo Go](https://expo.dev/client)** em seu celular para ver o app em funcionamento.

## 🤝 Como Contribuir

Contribuições são bem-vindas! Se você tiver sugestões de melhorias ou encontrar algum bug, sinta-se à vontade para:

1.  Fazer um fork do projeto.
2.  Criar uma nova branch (`git checkout -b feature/minha-melhoria`).
3.  Fazer suas alterações e commitar (`git commit -m 'feat: Adiciona nova funcionalidade'`).
4.  Enviar o código para sua branch (`git push origin feature/minha-melhoria`).
5.  Abrir um Pull Request.

## 📄 Licença

Este projeto está sob a licença MIT. Para mais detalhes, veja o arquivo `LICENSE`.

## 🧑‍💻 Autor

**GilianoGN** - [Seu Perfil do GitHub](https://github.com/GilianoGN)