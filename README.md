# Pousada Solar do Forte — Site Oficial

## Regra de Palavra em Destaque nos Títulos

Para destacar uma palavra ou expressão curta (até 3 palavras) em qualquer título (`<h1>` da Hero ou `<h2>` das seções), envolva o trecho com `*asterisco*` diretamente na copy ou nos arquivos de dados:

- Exemplo em fundo claro: `"Hospedagem prática junto à Praia da Lagoinha, *flats*"` → renderiza `flats` em `--ambar-destaque-claro` (`#A86A0C`).
- Exemplo em fundo escuro / Hero: `"Cada estadia no tempo do *litoral norte*"` → renderiza `litoral norte` em `--laranja-sol` (`#ED9A12`).

Regras do sistema `<RichTitle />` ([src/components/ui/RichTitle.tsx](src/components/ui/RichTitle.tsx)):
1. Máximo de **1 destaque por título** (sem itálico, sem negrito extra, sem sublinhado, sem fundo — apenas cor).
2. Títulos sem `*asterisco*` são renderizados 100% na cor normal.
3. Em fundo claro, o destaque por cor só deve ser usado em títulos grandes (`>= 24px`, ou `>= 18,66px` em negrito) para manter conformidade WCAG AA.
