# 🚀 Guia de Hospedagem - PedroBoniniVFX

## 📋 Checklist antes de hospedar:

### ✅ Estrutura de Arquivos
```
Site/
├── pedrobonini-portfolio.html (arquivo principal)
├── pedrobonini-style.css
├── pedrobonini-script.js
├── .htaccess
└── Imagems Do Site/
    ├── profile.jpg
    ├── logo site.avif
    ├── background.mp4
    ├── MIBR.jpg
    ├── Riot Games.jpg
    ├── Gaming.png
    ├── HBO Max - The Last Of US.jpeg
    ├── Matuê Rock in rio 2024.jpg
    ├── Mc Hariel.png
    ├── Spotify.jpg
    ├── Heineken.jpg
    ├── Outback multi show.jpg
    ├── Monster Energy.jpg
    ├── Red Bull.jpg
    ├── Coca Cola.jpg
    ├── Burguer KIng.jpg
    ├── McDonals.jpg
    ├── Liza.png
    ├── Adidas.jpg
    ├── 3D.png
    ├── puma.jpg
    ├── samsung.jpg
    ├── vivo.jpg
    ├── Apple.jpg
    ├── after-effects-logo-final.png
    ├── premiere-logo-cc.png
    ├── photoshop-logo.png
    ├── davinci-logo-hd.png
    └── blender-logo-official.png
```

## 🌐 Hospedagem Recomendada:

### Opção 1: **Netlify** (Grátis e Fácil)
1. Acesse: https://www.netlify.com
2. Arraste a pasta "Site" para o Netlify
3. Pronto! Seu site estará online

### Opção 2: **Vercel** (Grátis e Rápido)
1. Acesse: https://vercel.com
2. Importe a pasta "Site"
3. Deploy automático

### Opção 3: **GitHub Pages** (Grátis)
1. Crie um repositório no GitHub
2. Faça upload da pasta "Site"
3. Ative GitHub Pages nas configurações

### Opção 4: **Hostinger/HostGator** (Pago)
1. Faça upload via FTP
2. Coloque todos os arquivos na pasta `public_html`
3. Acesse seu domínio

## ⚙️ Configurações Importantes:

### Arquivo Principal
- Renomeie `pedrobonini-portfolio.html` para `index.html` (opcional, mas recomendado)

### Permissões de Arquivos (FTP)
- Arquivos HTML/CSS/JS: 644
- Pasta "Imagems Do Site": 755
- Imagens: 644

### Domínio Personalizado
- Configure seu domínio para apontar para o servidor
- Adicione SSL/HTTPS (geralmente grátis com Let's Encrypt)

## 🔧 Teste Antes de Hospedar:

1. Abra `pedrobonini-portfolio.html` no navegador
2. Verifique se todas as imagens carregam
3. Teste a navegação entre seções
4. Teste em mobile (F12 > modo responsivo)
5. Verifique os links das redes sociais

## 📱 URLs das Redes Sociais (Atualize se necessário):

- YouTube: https://youtube.com/@pedroboninivfx
- Twitch: https://twitch.tv/pedroboninivfx
- Twitter/X: https://twitter.com/pedroboninivfx
- Instagram: https://instagram.com/pedroboninivfx
- LinkedIn: https://linkedin.com/in/pedroboninivfx

## ✨ Dicas Finais:

1. **Otimize as imagens** antes de hospedar (use TinyPNG.com)
2. **Teste o site** em diferentes navegadores
3. **Configure Google Analytics** para monitorar visitas
4. **Adicione um domínio personalizado** (ex: pedrobonini.com)
5. **Ative HTTPS** para segurança

## 🆘 Problemas Comuns:

### Imagens não carregam:
- Verifique se a pasta "Imagems Do Site" foi enviada
- Confirme que os nomes dos arquivos estão corretos (case-sensitive)

### Site não abre:
- Certifique-se que o arquivo principal está na raiz
- Verifique se o nome é `index.html` ou configure o servidor

### Vídeo não reproduz:
- Confirme que `background.mp4` foi enviado
- Verifique o tamanho do arquivo (máx 50MB recomendado)

---

**Seu site está pronto para hospedagem! 🎉**
