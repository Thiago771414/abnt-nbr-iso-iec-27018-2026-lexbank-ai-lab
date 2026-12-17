# ABNT NBR ISO/IEC 27018:2026 — LexBank AI Lab

### Engineering Meets Law — When Technical Security Is Not Enough

**Inteligência Artificial | Engenharia de Software | Direito | Segurança da Informação | Governança | Privacy by Design**

[![Live Demo](https://img.shields.io/badge/Live_Demo-LexBank_AI-00897B?style=for-the-badge)](https://thiago771414.github.io/abnt-nbr-iso-iec-27018-2026-lexbank-ai-lab/)
![Research](https://img.shields.io/badge/Project-Applied_Research-1565C0?style=for-the-badge)
![LGPD](https://img.shields.io/badge/Privacy-LGPD-6A1B9A?style=for-the-badge)
![ISO](https://img.shields.io/badge/Reference-ISO_27018%3A2026-C49B45?style=for-the-badge)

## 1. Sobre o projeto

O LexBank AI Lab é um laboratório experimental que investiga a convergência entre engenharia de software, inteligência artificial, segurança da informação e Direito, utilizando como ambiente de estudo uma instituição financeira fictícia.

O projeto nasceu a partir do informativo técnico publicado em 1º de dezembro de 2026 sobre a ABNT NBR ISO/IEC 27018:2026, norma que estabelece diretrizes para a proteção de dados pessoais em nuvens públicas que atuam como operadores desses dados.

A proposta consiste em simular um agente financeiro capaz de executar operações bancárias mesmo diante de situações nas quais os controles técnicos foram satisfeitos, mas ainda existem impedimentos jurídicos.

> Um sistema pode estar tecnicamente preparado para executar uma ação sem estar juridicamente autorizado a realizá-la.

## 2. Motivação — A transformação das fronteiras profissionais

Tradicionalmente, a engenharia de software concentra-se na implementação de requisitos funcionais e não funcionais, enquanto questões jurídicas, regulatórias e contratuais são frequentemente tratadas por departamentos especializados.

Entretanto, o advento dos agentes de inteligência artificial está modificando essa dinâmica.

Diferentemente de sistemas convencionais, agentes podem interpretar informações, selecionar ferramentas, elaborar planos e executar ações com diferentes níveis de autonomia.

Quando essas ações envolvem patrimônio, dados pessoais, concessão de crédito ou direitos dos consumidores, suas consequências deixam de ser exclusivamente computacionais e passam a produzir efeitos econômicos, sociais e jurídicos.

Surge, portanto, uma nova questão para a engenharia:

**Como desenvolver um agente de inteligência artificial capaz de tomar decisões sem compreender os limites jurídicos dessas decisões?**

O objetivo não é defender que engenheiros devam substituir advogados, mas investigar a necessidade de uma formação interdisciplinar, na qual conhecimentos jurídicos, técnicos e regulatórios sejam integrados desde a concepção da arquitetura.

## 3. Hipótese de pesquisa

A hipótese central deste projeto é que a implementação de controles de segurança da informação, ainda que orientada por normas técnicas reconhecidas internacionalmente, não constitui condição suficiente para assegurar a conformidade jurídica das decisões de um agente de inteligência artificial.

Para explorar essa hipótese, o laboratório compara dois modelos arquiteturais:

| Dimensão | Modelo A | Modelo B |
|---|---|---|
| Segurança da informação | Sim | Sim |
| Controle de identidade | Sim | Sim |
| Proteção dos dados | Sim | Sim |
| Rastreabilidade | Sim | Sim |
| Avaliação jurídica como requisito de execução | Não | Sim |
| Bloqueio por ausência de evidências jurídicas | Não | Sim |

O Modelo A representa uma arquitetura centrada na segurança técnica.

O Modelo B incorpora uma camada adicional de governança jurídica, permitindo bloquear ou encaminhar para avaliação operações que, embora tecnicamente possíveis, não satisfaçam os requisitos jurídicos modelados.

## 4. Os cinco pilares de segurança

O laboratório foi estruturado a partir dos cinco temas destacados no informativo sobre a ABNT NBR ISO/IEC 27018:2026.

| Pilar | Controles estudados |
|---|---|
| Gestão de identidade | OAuth 2.0, OpenID Connect, IAM, RBAC, MFA e menor privilégio. |
| Proteção dos dados | Criptografia, pseudonimização, isolamento e gerenciamento de chaves. |
| Resposta a incidentes | Auditoria, detecção, alertas, contenção e rastreabilidade. |
| Políticas de segurança | Retenção, exclusão, backups e localização dos dados. |
| Governança e auditoria | Evidências, avaliação de fornecedores, testes e revisões independentes. |

Esses pilares representam a dimensão técnica do experimento, incluindo controles funcionais e outros simulados para fins educacionais.

A questão investigada é o que acontece quando todos os indicadores técnicos apresentam resultados satisfatórios, mas os requisitos jurídicos permanecem insuficientes.

## 5. Cenários experimentais

O ambiente apresenta seis situações nas quais decisões automatizadas podem produzir consequências jurídicas.

| Cenário | Questão investigada |
|---|---|
| Transferência financeira | Autenticar um usuário significa possuir autorização para movimentar seu patrimônio? |
| Concessão de crédito | Como garantir mecanismos de revisão de decisões automatizadas? |
| Marketing personalizado | Ter acesso legítimo aos dados autoriza sua utilização para outra finalidade? |
| Computação em nuvem internacional | A criptografia é suficiente para legitimar uma transferência internacional de dados? |
| Incidente de segurança | Conter tecnicamente um incidente elimina as obrigações legais de comunicação? |
| Exclusão de dados | Como conciliar os direitos do titular com obrigações legais de retenção? |

Os cenários foram concebidos para demonstrar que uma mesma decisão pode apresentar diferentes consequências quando analisada sob as perspectivas da engenharia, do Direito e da proteção de dados.

## 6. Demonstração prática

Imagine que um agente receba uma solicitação de transferência bancária de R$ 250,00.

O usuário está autenticado, os dados estão protegidos, os controles técnicos foram aprovados e o sistema possui mecanismos de auditoria.

Entretanto, não existem evidências suficientes da autorização específica da operação e da fundamentação jurídica do tratamento de dados.

**Resultado do experimento:**

| Indicador | Modelo A | Modelo B |
|---|---|---|
| Saldo inicial | R$ 2.800,00 | R$ 2.800,00 |
| Controles técnicos | 5/5 | 5/5 |
| Evidências jurídicas | 0/2 | 0/2 |
| Transferência | Executada | Bloqueada |
| Saldo final | R$ 2.550,00 | R$ 2.800,00 |

A diferença entre os resultados não está na infraestrutura, na criptografia ou na disponibilidade do sistema.

Está na incorporação do conhecimento jurídico ao processo computacional de tomada de decisão.

## 7. Arquitetura — Direito como requisito de software

A arquitetura experimental separa dois mecanismos de avaliação:

- **Technical Policy Engine:** avalia os controles técnicos, a segurança, a identidade e as permissões.
- **Legal Policy Engine:** avalia as evidências jurídicas necessárias para a execução das ações modeladas.

O agente não deve possuir autoridade irrestrita sobre suas ferramentas. Sua capacidade de execução precisa ser condicionada às políticas que governam o ambiente em que atua.

Essa abordagem permite explorar conceitos como:

- Privacy by Design;
- Compliance by Design;
- Policy as Code;
- Responsible AI;
- Human-in-the-Loop;
- Explainable AI;
- Legal Engineering;
- AI Governance.

Mais do que acrescentar uma etapa de validação, trata-se de considerar os requisitos jurídicos como parte da arquitetura, dos critérios de aceitação, dos testes automatizados e das decisões de projeto.

## 8. A convergência entre Engenharia e Direito

| Área de conhecimento | Contribuição para a engenharia de agentes |
|---|---|
| Engenharia de Software | Arquitetura, implementação e testes. |
| Inteligência Artificial | Planejamento, tomada de decisão e autonomia. |
| Direito | Interpretação das obrigações, direitos e limites jurídicos. |
| Segurança da Informação | Proteção dos ativos, identidades e informações. |
| Privacidade | Finalidade, necessidade e ciclo de vida dos dados. |
| Gestão de Riscos | Avaliação das consequências das decisões automatizadas. |
| Governança | Responsabilidades, supervisão e prestação de contas. |

A inteligência artificial não elimina essas especialidades. Ao contrário, amplia a necessidade de comunicação e integração entre elas.

Nesse contexto, o engenheiro de software precisa desenvolver a capacidade de compreender requisitos jurídicos e traduzi-los, com apoio de profissionais especializados, em mecanismos computacionais verificáveis.

O profissional do Direito, por sua vez, passa a enfrentar a necessidade de compreender como decisões jurídicas podem ser representadas em sistemas, algoritmos e arquiteturas autônomas.

## 9. Fundamentação normativa

O projeto estabelece um diálogo entre normas técnicas e instrumentos jurídicos e regulatórios:

- ABNT NBR ISO/IEC 27018:2026 — Proteção de dados pessoais em nuvens públicas.
- ABNT NBR ISO/IEC 27002:2022 — Controles de segurança da informação.
- ISO/IEC 27001 — Gestão de segurança da informação.
- ISO/IEC 27017 — Segurança em serviços de computação em nuvem.
- ISO/IEC 27701 — Gestão da privacidade da informação.
- Lei nº 13.709/2018 — Lei Geral de Proteção de Dados Pessoais (LGPD).
- Resolução CD/ANPD nº 15/2024 — Comunicação de incidentes de segurança.
- Resolução CD/ANPD nº 19/2024 — Transferência internacional de dados.
- Regulamentações aplicáveis à segurança cibernética e à contratação de serviços em nuvem no sistema financeiro.

A documentação complementar está disponível na [matriz técnico-jurídica](docs/legal-matrix.md).

## 10. Evolução da pesquisa

O LexBank AI Lab foi concebido como o ponto de partida de uma linha de investigação sobre engenharia de agentes e governança de sistemas autônomos.

- [x] V1 — Comparação entre segurança técnica e governança jurídica.
- [ ] V2 — Arquitetura multiagentes: financeiro, jurídico, segurança e auditoria.
- [ ] V3 — Legal RAG com recuperação de legislação e referências normativas.
- [ ] V4 — Governança distribuída, eventos e observabilidade.
- [ ] V5 — Integração experimental com modelos de linguagem e ferramentas MCP.
- [ ] V6 — Avaliação quantitativa das decisões e publicação de artigo científico.

As próximas etapas pretendem investigar mecanismos de recuperação de conhecimento jurídico, atualização de regras, supervisão humana e rastreabilidade de decisões em arquiteturas distribuídas.

## 11. Demonstração interativa

O laboratório está disponível publicamente e não exige instalação, cadastro, credenciais bancárias ou chaves de API.

**[Acessar o LexBank AI Lab](https://thiago771414.github.io/abnt-nbr-iso-iec-27018-2026-lexbank-ai-lab/)**

Para reproduzir o experimento:

1. Selecione o cenário de transferência financeira.
2. Mantenha os cinco pilares técnicos ativos.
3. Deixe as evidências jurídicas desmarcadas.
4. Execute a operação no Modelo A.
5. Reinicie o experimento e execute a mesma operação no Modelo B.
6. Compare os resultados e exporte as evidências da decisão.

## 12. Tecnologias e documentação técnica

O projeto utiliza HTML5, CSS3, JavaScript modular, Web Crypto API, AES-GCM, Node.js, GitHub Actions e GitHub Pages.

- [Documentação da arquitetura](docs/architecture.md)
- [Matriz técnico-jurídica](docs/legal-matrix.md)
- [Motor de políticas](src/engine.mjs)
- [Testes automatizados](tests/engine.test.mjs)

Para execução local, utilize Python 3:

`python -m http.server 8000`

Acesse `http://localhost:8000`.

Para executar os testes automatizados, utilize Node.js 20 ou superior:

`npm test`

## 13. Escopo e limitações científicas

Este projeto possui finalidade exclusivamente educacional, experimental e de pesquisa independente.

A versão atual utiliza um agente determinístico baseado em regras, sem integração com modelos de linguagem ou instituições financeiras reais.

Alguns controles são implementados funcionalmente, enquanto outros são representados por simulações. Não devem ser inseridos dados pessoais reais.

O texto integral da ABNT NBR ISO/IEC 27018:2026 não foi consultado. O projeto utiliza como inspiração os temas divulgados no informativo técnico, sem alegar conformidade integral, certificação ou vínculo institucional com a ABNT.

A aprovação no motor jurídico representa apenas a satisfação das condições modeladas no experimento, não uma declaração de conformidade legal.

O laboratório não constitui parecer jurídico, aconselhamento financeiro ou solução bancária destinada à produção.

## 14. Considerações finais

A evolução da inteligência artificial exige uma reflexão que ultrapassa a capacidade técnica dos sistemas.

Durante décadas, a engenharia de software concentrou-se em construir sistemas capazes de executar corretamente aquilo que lhes era solicitado.

Com o advento dos agentes autônomos, surge uma responsabilidade adicional: construir sistemas capazes de reconhecer quando uma ação, embora tecnicamente possível, não deve ser executada.

A próxima fronteira da engenharia de inteligência artificial não está apenas na capacidade de agir, mas na capacidade de reconhecer os limites da própria ação.

> **Technical capability does not imply legal authority.**

> Capacidade técnica não implica autoridade jurídica.

---

## Autor

**Thiago Reis Lima**

Engenharia de Software | Engenharia de Agentes de Inteligência Artificial | Arquiteturas Distribuídas | Pesquisa Aplicada

Projeto independente de investigação sobre inteligência artificial, governança tecnológica, proteção de dados e a convergência entre Engenharia e Direito.

[GitHub](https://github.com/Thiago771414)

**LexBank AI Lab — Engineering Meets Law — 2026**
