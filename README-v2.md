# LexBank AI Lab — V2: Authority & Accountability

## From Diamond Problem to Instruction Hierarchy

Conflitos de autoridade na engenharia de agentes de inteligência artificial. Extensão educacional independente de Thiago Reis Lima, em diálogo com o ATLAS AI-103 e o Systems Resonance Lab.

### Questão de pesquisa

A capacidade técnica de realizar uma ação não concede autoridade jurídica para realizá-la. A versão 2 acrescenta um segundo problema: quando várias fontes influenciam uma decisão, quem possui autoridade para decidir? O Diamond Problem é um problema de herança múltipla; a arbitragem de controles ferroviários e a hierarquia de instruções são analogias estruturais, não equivalências técnicas. A validação externa da execução deve ser distinta do comportamento probabilístico do modelo.

### Bancada

Sete cenários fictícios: operação regular, conflito multiagente, documento não confiável, proteção degradada, uso indevido deliberado, erro sem intenção maliciosa e identidade não comprovada. O estudante prevê a decisão e compara uma recomendação isolada com a aplicação de uma política externa determinística. O laudo mostra as evidências, as condições insuficientes e as responsabilidades a investigar. Pode ser exportado em JSON. Nenhum modelo real, sistema bancário, sensor físico ou ferramenta externa é acionado. A política é conservadora e didática, não um motor jurídico para produção.

### Responsabilidade humana

A contribuição causal de um modelo não resolve, por si, a questão da responsabilidade jurídica. A intenção de quem utiliza, as escolhas de projeto, os deveres de cuidado de provedores, integradores e operadores e as evidências de supervisão devem ser examinados separadamente. Não atribuímos porcentagens de culpa. A hipótese da IA como “vítima” é uma metáfora filosófica, não uma afirmação de consciência ou personalidade jurídica.

### Contexto internacional

A identidade visual (azul-marinho, dourado, vermelho e branco) tem como referência o G20 de Miami, realizado em 14–15/12/2026. A imagem fornecida pelo autor aparece apenas no bloco contextual, com indicação de que não existe vínculo oficial; não implica licença de marca, patrocínio ou endosso. O recorte conserva o símbolo e reproduz o rótulo Miami 2026 como texto acessível. Caso haja dúvida sobre direito de uso da marca na publicação pública, substitua a imagem por uma referência textual ao evento. A ação ajuizada por quatro procuradorias estaduais dos EUA em 16/12/2026 é mencionada como pedido judicial, não como liminar concedida ou consequência comprovada da cúpula.

### Atualização do repositório existente

Este pacote é uma **atualização incremental**, não uma cópia integral do repositório. A página inicial foi reconstruída a partir do `index.html` consultado no GitHub, conservando os IDs, referências de CSS/JS e conteúdo original, com um novo acesso à bancada. Os demais arquivos originais não são substituídos. Não apague `src/`, `docs/`, `.github/`, `package.json`, `README.md` nem os testes existentes. Não use `git rm -r .` nesta atualização.

1. Extraia o ZIP.
2. Copie todos os arquivos e diretórios de dentro dele para a raiz do repositório existente, mesclando pastas. O `index.html` é o único arquivo existente que se pretende substituir. Se você alterou a página inicial desde a consulta, compare as diferenças antes de sobrescrever.
3. Confira `git status` e `git diff -- index.html`.
4. Execute `node --test tests/authority.test.mjs` para testar o novo módulo.
5. Execute `git add -A`, `git commit -m "feat: add instruction hierarchy and accountability lab"` e `git push origin main`.

Também é possível usar Add file → Upload files no GitHub, preservando a estrutura das pastas. Não envie o ZIP como um arquivo único ao repositório. O GitHub Pages existente continua no mesmo endereço, e o novo módulo estará em `/authority.html` após o deploy.

Para experimentar apenas o módulo novo, execute `python -m http.server 8000` na raiz deste pacote e visite `http://localhost:8000/authority.html`. A página `index.html` precisa dos arquivos originais do LexBank, por isso deve ser executada no repositório completo. Sem build, credenciais, dependências de terceiros ou backend.

### Referências

- [Conselho Europeu: G20 Miami, 14–15/12/2026](https://www.consilium.europa.eu/en/meetings/international-summit/2026/12/14-15/)
- [Declaração de Doral, 15/12/2026](https://www.whitehouse.gov/presidential-actions/2026/12/doral-declaration/)
- [Rhode Island Attorney General: ação de 16/12/2026](https://riag.ri.gov/press-releases/attorney-general-neronha-bipartisan-coalition-sue-ai-companies-seeking-independent)
- [OpenAI: The Instruction Hierarchy (2024)](https://openai.com/index/the-instruction-hierarchy/)
- [OpenAI: Improving instruction hierarchy in frontier LLMs (2026)](https://openai.com/index/instruction-hierarchy-challenge/)
- [OpenAI Model Spec](https://model-spec.openai.com/)
- [OWASP: Prompt Injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)
- [OWASP: Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/)

Não é produto oficial do G20, da ABNT, da Microsoft, da OpenAI ou de instituição financeira. Nenhuma certificação de conformidade é declarada.
