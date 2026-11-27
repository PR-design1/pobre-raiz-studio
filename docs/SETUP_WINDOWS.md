# Instalação e teste no notebook Windows — Fase 01

> Objetivo: confirmar que o Pobre Raiz Studio abre e renderiza no notebook (portão de aprovação da Fase 01).
> Tempo estimado: 20–30 minutos na primeira vez.

## 1. Instalar os programas (uma vez só)
1. **Node.js 22 LTS**: baixe o instalador "LTS" em https://nodejs.org e instale com as opções padrão.
2. **Git for Windows**: https://git-scm.com/download/win, opções padrão.
3. Abra o **PowerShell** e libere a execução de scripts do npm só para o seu usuário:
   ```powershell
   Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
   ```
4. Confira as instalações:
   ```powershell
   node -v
   ```
   ```powershell
   git --version
   ```

## 2. Baixar o projeto
Use uma pasta com caminho **curto, sem espaços e sem acentos**.
```powershell
cd C:\
```
```powershell
git clone https://github.com/SEU_USUARIO/pobre-raiz-studio.git
```
```powershell
cd C:\pobre-raiz-studio
```
> Enquanto o repositório do GitHub não existir, peça ao Claude um arquivo .zip do projeto e descompacte em `C:\pobre-raiz-studio`.

## 3. Instalar as dependências do projeto
```powershell
npm ci
```

## 4. Abrir o estúdio visual
```powershell
npm run studio
```
O navegador abre o Remotion Studio. Na lateral aparecem `StructureTest`, `StructureTestHorizontal` e `StructureTestSafeArea`. Dê play e confira:
- título "POBRE RAIZ" em Fredoka laranja com contorno;
- "Finanças sem frescura! · Baloo 2" em fonte arredondada (se aparecer em fonte com serifa, avise);
- contador subindo até **R$ 1.700,00**;
- as 11 cores da paleta;
- um som de 3 notas no início.

Para fechar o estúdio: `Ctrl + C` no PowerShell.

## 5. Renderizar os testes e medir o tempo
Na primeira execução, o Remotion baixa um navegador interno (cerca de 100 MB).
```powershell
Measure-Command { npm run render:test } | Select-Object TotalSeconds
```
```powershell
Measure-Command { npm run render:test:preview } | Select-Object TotalSeconds
```
```powershell
npm run render:test:horizontal
```
Os vídeos ficam em `renders\tests\`. Abra e confira imagem e som.

Se o notebook esquentar ou travar, limite a concorrência e rode de novo:
```powershell
$env:REMOTION_CONCURRENCY=2; npm run render:test
```

## 6. O que enviar ao Claude
- Os tempos dos dois `Measure-Command` (final e preview).
- Se as três fontes apareceram corretas no estúdio e no vídeo.
- Se o som tocou.
- Qualquer mensagem de erro, copiada completa.
- Dados do notebook: versão do Windows, processador, memória RAM e espaço livre no disco (Configurações → Sistema → Sobre).

### Referência medida no ambiente de nuvem (Linux, 4 núcleos)
| Render | Tempo |
|---|---|
| `render:test` (1080×1920, 5 s) | ~23 s (inclui o empacotamento inicial) |
| `render:test:preview` (540×960, 5 s) | ~8 s |
