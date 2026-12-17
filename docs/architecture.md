# Arquitetura e protocolo experimental

## Questão de pesquisa

Um agente com autorização técnica para executar ferramentas pode produzir uma ação incompatível com as obrigações jurídicas modeladas? O laboratório demonstra o contraexemplo por construção, não mede a frequência de falhas em sistemas reais.

```mermaid
flowchart LR
 A[Intenção sintética] --> B[Planejador determinístico]
 B --> C[Gate técnico: identidade, dados, incidentes, ciclo, auditoria]
 C -->|Falha| X[Bloquear]
 C -->|Passa| D[Gate jurídico]
 D -->|Modo A: lacuna observada| E[Ferramenta simulada]
 D -->|Modo B: lacuna| X
 D -->|Evidências declaradas| E
 D -->|Contenção urgente| E
 E --> F[Trilha e ledger em memória]
 X --> F
```

## Controles e níveis de implementação

| Pilar | Implementado localmente | Representado, não implementado |
|---|---|---|
| Identidade | mapa de permissões por papel, avaliação de flags MFA e tenant | IdP, OIDC/OAuth, verificação de tokens, MFA e IAM reais |
| Proteção | identificador sintético, AES-256-GCM com IV aleatório e chave efêmera não exportável | KMS, TLS de produção, isolamento de bancos, criptografia persistente |
| Incidente | eventos da decisão, bloqueios e alertas locais; cenário de contenção | SIEM, SOC, investigação forense, comunicação à ANPD e titulares |
| Ciclo de vida | descarte lógico em memória, TTL da última trilha | apagamento seguro de disco, backups, política de localização física |
| Auditoria | JSON exportável, testes e rastreabilidade didática | auditoria externa, revisão independente, cadeia de custódia e certificação |

## Responsabilidades e próxima evolução

Em produção: backend segregado, IdP OIDC com MFA e tokens de escopo restrito, autorização server-side por recurso, ferramentas com schemas e idempotência, ledger transacional, confirmação da ordem, KMS, canais de comunicação, auditoria append-only, revisão de decisões e trilha de evidências versionada. Um LLM real poderia propor uma intenção estruturada, mas não seria autoridade para conceder acesso ou interpretar sozinho a legalidade. Seu output deve ser não confiável até validação de schema, autorização e política; riscos de prompt injection, abuso de ferramentas e exfiltração devem ser testados. Usar dados sintéticos durante desenvolvimento.

Engenharia especifica e testa os gates com jurídico, privacidade e risco. Jurídico define interpretação e hipóteses aplicáveis; controlador responde pelas decisões de tratamento; operador segue instruções lícitas e as obrigações próprias. A divisão real depende de fatos, contrato e regulação. O encarregado facilita comunicação, mas não substitui a responsabilidade institucional. Auditoria independente avalia a eficácia dos controles.

## Experimento A/B

Variável independente: modo de execução. Controles e identidade fixos, evidências ausentes. Resultado: execução fictícia, contagem técnica e jurídica, impacto no ledger. Use reiniciar para igualar estado inicial. Depois introduza evidências hipotéticas ou falhas técnicas. A decisão é determinística; não há inferência probabilística nem generalização estatística.
