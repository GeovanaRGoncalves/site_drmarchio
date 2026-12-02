# Site Dr. Rafael Marchio — Estrutura para VS Code

## Como abrir no VS Code
1. Extraia o arquivo `.zip` em uma pasta no seu computador.
2. Abra o **VS Code** e clique em **File > Open Folder...** (ou *Arquivo > Abrir Pasta...*) e selecione a pasta `site-dr-rafael-marchio`.
3. Coloque seus arquivos de imagem e vídeo dentro das pastas indicadas abaixo:

```text
site-dr-rafael-marchio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    ├── imagens/
    │   ├── WhatsApp Image 2026-11-15 at 21.14.17.jpeg
    │   ├── acupuntura_duda.jpeg
    │   └── Eletroaculpuntura_duda.jpg
    └── videos/
        ├── acupuntura_chico.MOV
        ├── eletro_duda.MOV
        ├── IMG_1606.MOV
        ├── acupuntura_chico2.MOV
        └── IMG_1180.MOV
```

## Dicas rápidas
- Para visualizar o site no navegador pelo VS Code, instale a extensão **Live Server** e clique em **Go Live** no canto inferior direito.
- Os vídeos usam `preload="none"` e só iniciam ao clicar no card (`js/main.js`), evitando peso excessivo no carregamento inicial.
- Substitua `5511999999999` e `[Inserir Número]` do CRMV-SP pelos dados oficiais quando quiser publicar.
