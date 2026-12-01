# DxfDrawingUnit

## Visão geral
Unidade das coordenadas do DXF usada por [processDxf](../formats/dxf/processDxf.ts).
## Responsabilidades
Permitir que quem chama corrija um cabeçalho `$INSUNITS` errado sem editar o arquivo.
## Entradas e saídas
`file` segue o cabeçalho (sem unidade ou 0 = mm); `mm` lê as coordenadas em milímetros;
`in` lê em polegadas (×25,4).
## Fluxo principal
`CuttingTimeOptions.drawingUnit` → `calculateCuttingTimeFromDxf` → fator de escala do `processDxf`.
## Erros e casos-limite
Desenho feito em mm num modelo imperial declara `$INSUNITS = 1`: com `file` sai 25,4× maior;
use `mm`. Com `mm`/`in` o cabeçalho é ignorado, inclusive unidades não suportadas.
## Exemplos
`calculateCuttingTimeFromDxf(dxf, { materialThickness: 0.8, drawingUnit: 'mm' })`
## Dependências e integrações
Opção de [CuttingTimeOptions](./CuttingTimeOptions.doc.md); só afeta a entrada DXF.
