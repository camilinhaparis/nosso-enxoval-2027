# Nosso Enxoval 2027 💙

Checklist compartilhado para acompanhar o enxoval do bebê (nascimento previsto em 06/03/2027, Viterbo, Itália).

## O que este projeto faz

- Mostra o progresso geral e o progresso por categoria.
- Permite marcar/desmarcar itens.
- Sincroniza as alterações entre pessoas que abrem o mesmo site.
- Compartilha um campo de anotações.
- Atualiza em tempo real usando Supabase Realtime.
- Pode ser publicado gratuitamente na Vercel, conforme os limites e termos dos planos.

## Estrutura

```text
nosso-enxoval-2027/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── .env.example
├── .gitignore
├── src/
│   ├── main.js
│   ├── data/checklist.js
│   ├── services/supabase.js
│   └── styles/style.css
└── supabase/schema.sql
```

## 1. Criar o projeto no Supabase

1. Acesse https://supabase.com/ e crie uma conta.
2. Crie um projeto novo (guarde a senha do banco em local seguro).
3. Abra **SQL Editor** no painel do Supabase.
4. Abra o arquivo `supabase/schema.sql` deste projeto, copie todo o conteúdo e execute no SQL Editor.
5. Em **Project Settings → API** (ou Connect), copie a **Project URL** e a chave pública **anon/publishable**.

> Importante: este é um checklist público por link. As políticas SQL permitem que visitantes anônimos leiam e alterem o checklist e as anotações. Não coloque dados pessoais, documentos, informações médicas ou qualquer segredo nele. Nunca use a chave `service_role` no navegador.

## 2. Configurar localmente (opcional)

Requer Node.js instalado.

1. Faça uma cópia de `.env.example` com o nome `.env.local`.
2. Preencha:
   - `VITE_SUPABASE_URL` com a Project URL.
   - `VITE_SUPABASE_ANON_KEY` com a chave pública anon/publishable.
3. No terminal, dentro da pasta do projeto, execute:

```bash
npm install
npm run dev
```

4. Abra o endereço local indicado pelo Vite.

Para testar a versão de produção:

```bash
npm run build
npm run preview
```

## 3. Publicar no GitHub

1. Crie um repositório no GitHub chamado `nosso-enxoval-2027`.
2. Envie todos os arquivos desta pasta para o repositório.
3. Não envie o arquivo `.env.local` (ele já está no `.gitignore`).

## 4. Publicar na Vercel

1. Acesse https://vercel.com/ e entre usando sua conta GitHub.
2. Escolha **Add New → Project** e importe `nosso-enxoval-2027`.
3. A Vercel normalmente detecta Vite automaticamente. Build command: `npm run build`; Output Directory: `dist`.
4. Em **Environment Variables**, adicione:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Clique em Deploy.
6. Compartilhe o endereço `.vercel.app` com seu marido.

Quando alterar o código e enviar para o GitHub, a Vercel fará novo deploy automaticamente.

## 5. Testar a sincronização

1. Abra o link da Vercel no seu celular.
2. Abra o mesmo link no celular do seu marido ou em uma janela privada.
3. Marque um item em um aparelho.
4. Confirme que a porcentagem e a marcação aparecem no outro.

## Como funciona o acesso público

Este projeto foi configurado para que qualquer pessoa com o link possa visualizar e marcar itens, conforme a opção escolhida. Não há login nem controle de quem alterou cada item. Qualquer visitante pode desmarcar itens ou editar as anotações.

Se quiser restringir o acesso futuramente, será necessário adicionar autenticação e mudar as políticas RLS do Supabase. Não basta esconder o link.

## Personalizar a lista

Edite `src/data/checklist.js`. Os IDs dos itens precisam permanecer estáveis depois que o checklist começar a ser usado; não altere IDs existentes, pois o progresso salvo está associado a eles.

Edite `src/styles/style.css` para cores, fontes e layout.

## Observações

- O progresso e as anotações ficam no Supabase, não apenas no navegador.
- Se a conexão cair, a alteração pode não ser salva; confira o indicador de sincronização no topo.
- O projeto usa a chave pública do Supabase no navegador. A segurança depende das políticas RLS do banco.
