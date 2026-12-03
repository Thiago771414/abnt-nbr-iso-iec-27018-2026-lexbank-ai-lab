# LexBank AI Lab

**Engineering meets law — segurança técnica não equivale a conformidade jurídica.**

Laboratório educacional interativo para GitHub Pages, inspirado nos cinco temas do boletim de 01/12/2026 sobre a ABNT NBR ISO/IEC 27018, terceira edição indicada no informativo (22/10/2026). O objetivo é comparar duas arquiteturas de agentes financeiros e tornar explícita a dependência entre engenharia, direito, privacidade, produto e risco.

## Executar

Requer Python 3 para o servidor local e Node.js 20+ para testes (22 recomendado). Não há dependências npm, conta bancária, API externa, modelo de linguagem ou chave secreta.

```powershell
python -m http.server 8000
```

Abra `http://localhost:8000` no navegador. Não abra o HTML diretamente pelo explorador: módulos ES e Web Crypto dependem do contexto adequado. Em outro terminal:

```powershell
npm test
```

## Publicar no GitHub Pages

1. Extraia o ZIP. Entre na pasta `lexbank-ai-lab` e abra o terminal nessa pasta.
2. Crie um repositório público vazio chamado `lexbank-ai-lab` no GitHub (sem README inicial).
3. Execute, substituindo `SEU-USUARIO` pelo seu login:

```powershell
git init
git add .
git commit -m "feat: financial AI governance lab"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/lexbank-ai-lab.git
git push -u origin main
```

4. No GitHub, acesse **Settings → Pages → Build and deployment → Deploy from a branch**. Escolha `main` e `/ (root)`, salve. Mantenha HTTPS habilitado.
5. O endereço será `https://SEU-USUARIO.github.io/lexbank-ai-lab/`, quando o deploy estiver concluído. A aba Actions exibe o resultado dos testes e da publicação. Não há backend nem configuração de secrets.

## Experimento guiado

- Na transferência, mantenha os cinco pilares ativados e evidências jurídicas desmarcadas. No modo A, execute: o saldo fictício passa de R$ 2.800 para R$ 2.550, com 5/5 no gate técnico e 0/2 no jurídico.
- Reinicie para restaurar o mesmo saldo e escolha o modo B. Execute: 5/5 técnico, 0/2 jurídico, saldo inalterado.
- Clique em **Simular correções jurídicas**, execute: o modelo permite a operação. Isso representa hipóteses validadas, não comprovação jurídica.
- Desative MFA ou selecione visitante: o gate técnico impede a ação nos dois modos.
- Explore crédito, marketing, nuvem exterior, incidente e retenção. No incidente, a contenção não é adiada pela ausência da comunicação.
- Exporte o JSON de evidências; examine os campos `technical`, `legal`, `executed`, `status` e `cryptoDemo`. Descarte a trilha ou aguarde seu TTL didático de cinco minutos. O arquivo exportado não pode ser apagado pelo site.

## Organização

```text
index.html                 Interface estática responsiva
src/style.css              Design system e ilustração CSS em camadas
src/app.mjs                Console, interação, ledger e evidências em memória
src/engine.mjs             Agente determinístico, políticas e Web Crypto
tests/engine.test.mjs       Testes unitários (Node test runner)
docs/architecture.md        Arquitetura, limites e evolução de produção
docs/legal-matrix.md         Matriz técnico-jurídica e fontes
.github/workflows/ci.yml   CI para testes
.nojekyll                   Publicação estática sem Jekyll
```

## Limites importantes

O agente baseado em regras não é um LLM treinado nem aconselha sobre finanças. O gate técnico é um modelo simplificado: autenticação federada, MFA, IAM, isolamento de infraestrutura, backups, KMS, SIEM e auditoria independente não são serviços reais neste projeto. RBAC e verificação de saldo são lógica local; a criptografia AES-GCM usa Web Crypto com chave efêmera; a trilha exportável é JSON legível e não é inviolável. Nenhum dado real deve ser inserido. O site não usa armazenamento persistente nem solicita credenciais, não envia transações, notificações ou dados para terceiros. O host GitHub Pages pode registrar metadados de acesso conforme suas políticas.

A norma integral não foi consultada: o mapeamento não é cláusula a cláusula, não é certificação, parecer jurídico, nem prova empírica sobre conformidade de um banco real. O objetivo é demonstrar por construção que indicadores técnicos, isoladamente, não bastam para aprovar certas ações.
