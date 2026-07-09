# 🎭 Playwright do Zero — repositório companheiro

Este é o repositório oficial do curso **Automação de Testes com Playwright** da
[Avant QA's](https://avantqas.web.app). Aqui mora o **código pronto de cada aula** —
se você travar, é só comparar o seu com o daqui.

> 💡 **Como usar:** cada aula tem o código correspondente. Clone, instale e rode.
> Nas telas de código do curso, o Marcos vai te pedir pra **pausar e digitar** —
> mas se algo não bater, o gabarito está sempre aqui.

## ✅ Pré-requisitos

- **Node.js (LTS)** — https://nodejs.org  *(instale a opção "LTS")*
- **VS Code** — https://code.visualstudio.com
- Extensão **Playwright Test for VSCode** (autor: Microsoft)

## 🚀 Começando (Aula 01)

```bash
# 1. clone este repositório
git clone https://github.com/Mauricio19977/playwright-do-zero.git
cd playwright-do-zero

# 2. instale as dependências (baixa o Playwright)
npm install

# 3. instale os navegadores do Playwright
npx playwright install

# 4. rode os testes
npx playwright test              # modo invisível (headless), rápido
npx playwright test --headed     # com o navegador visível
npx playwright show-report       # abre o relatório visual
```

## 📚 Aulas

| Aula | Tema | Arquivo |
|------|------|---------|
| 01 | Seu primeiro teste: do zero ao verde | `tests/example.spec.ts` |
| 02 | Nosso primeiro teste do zero (login no Avant QA's) | `tests/login.spec.ts` *(em breve)* |

*(a tabela cresce conforme o curso avança)*

## 🆘 Travou?

1. Confira se o Node está instalado: `node --version` (tem que aparecer um número).
2. Rodou `npm install` e `npx playwright install`?
3. Ainda travou? Pergunta pra **Ava**, a assistente da plataforma — ela te ajuda a
   ler o erro e achar a causa. 🤖

---

Feito com 💚 pela Avant QA's · [avantqas.web.app](https://avantqas.web.app)
