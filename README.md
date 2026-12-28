# DIMAVIN

Sistema da Divisão de Manutenção de Vias Não Pavimentadas (SISEP / SUSEP – Prefeitura de Campo Grande).

- `index.html`: o sistema completo.
- `versao.json`: versão publicada. Ao publicar, altere aqui e em `SYSTEM_VERSION` no `index.html`.
- `geo/`: mapa e dados populacionais por bairro.
- `supabase/001_dimavin.sql`: estrutura do banco.

## Banco

Projeto Supabase "Prefeitura", em área própria: tabela `dimavin_registros`, área privada `dimavin_priv` e pastas de arquivos `dimavin-fotos` e `dimavin-docs`. Não usa nem altera nada de GEDREM, GERES, GEMAV ou SUSEP.

Não coloque senhas, códigos de ativação ou dados de pessoas neste repositório: ele é público.
