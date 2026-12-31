# 💰 Controle de Despesas

Sistema pessoal de controle de despesas, simples de abrir e lançar, com visual premium e funcionamento 100% no navegador — sem backend, sem cadastro e sem build.

## Como usar

Abra o `index.html` no navegador ou acesse a página publicada no GitHub Pages.

- **Lançar gasto:** toque em **＋ Lançar gasto**, informe valor, descrição, categoria, forma de pagamento e data. Datas futuras entram automaticamente como **a pagar**.
- **Editar ou apagar:** toque em **Editar** no lançamento.
- **Marcar como pago:** toque em **✓ Pagar** direto na lista.
- **Repetir no mês seguinte:** toque em **↻ Mês que vem** (útil para parcelas e contas recorrentes).
- **Navegar entre meses:** use as setas no topo, incluindo meses futuros.
- **Buscar e filtrar:** use a busca ou toque numa categoria do gráfico.
- **Orçamento:** defina um limite mensal por categoria e acompanhe a barra de progresso.
- **Tema:** alterne entre claro e escuro no botão 🌙/☀️.
- **Exportar/importar:** gere CSV para planilha ou backup JSON para guardar/restaurar seus dados.

Categorias: Alimentação, Transporte, Moradia, Contas, Saúde, Lazer, Compras e Outros.
Formas de pagamento: Pix, Cartão, Dinheiro, Boleto e Outro.

## Privacidade: onde ficam os dados?

Os dados ficam **somente no navegador que você está usando**, salvos em `localStorage`. Nada é enviado para servidor nenhum e o app começa zerado (sem nenhum dado pessoal embutido).

Isso também significa:

- Trocar de navegador ou de aparelho **não** leva os dados junto automaticamente.
- Limpar os dados do navegador pode apagar os lançamentos.
- Para se proteger, exporte o **backup JSON** de vez em quando e guarde o arquivo. Para restaurar, use **Importar backup JSON**.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `controle-despesas`).
2. Envie os arquivos deste projeto para o repositório: `index.html`, `styles.css`, `app.js`, `README.md` e `.nojekyll`.
3. No GitHub, abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
6. Aguarde alguns minutos. O site ficará disponível em um endereço parecido com:
   `https://SEU-USUARIO.github.io/controle-despesas/`

Não é necessário instalar nada nem rodar comando de build: é HTML, CSS e JavaScript puros.

## Estrutura

```text
controle-despesas-premium/
├── index.html   # estrutura da página
├── styles.css   # visual (claro/escuro, responsivo)
├── app.js       # lógica e armazenamento local
├── README.md    # este arquivo
└── .nojekyll    # publica os arquivos como estão no GitHub Pages
```

## Limitações

- Sem sincronização entre aparelhos (por design: privacidade e simplicidade).
- Sem login e sem compartilhamento de dados entre pessoas.
- O backup é manual, via exportação JSON.
