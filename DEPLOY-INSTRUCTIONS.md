# 🚀 Instruções de Deploy - Pedro Bonini VFX

## ✅ Checklist Pré-Deploy

### 1. Verificação de Arquivos Essenciais
- [ ] `index.html` - Página principal
- [ ] `assets/css/style.css` - Estilos principais
- [ ] `assets/js/main.js` - JavaScript principal
- [ ] `assets/js/portfolio-data.js` - Dados do portfolio
- [ ] `.htaccess` - Configurações do servidor
- [ ] `assets/images/profile.jpg` - Imagem de perfil
- [ ] Todas as imagens do portfolio em `assets/images/portfolio/`
- [ ] Logos dos softwares em `assets/images/software/`

### 2. Verificação de Configurações
- [ ] URLs atualizadas no `sitemap.xml`
- [ ] Domínio correto no `manifest.json`
- [ ] Links sociais corretos no código
- [ ] Email de contato atualizado

## 🌐 Processo de Deploy

### Passo 1: Preparação do Servidor
1. **Hospedagem Recomendada**: Apache com suporte a .htaccess
2. **PHP**: 7.4+ (opcional, para formulários futuros)
3. **SSL**: Certificado SSL/HTTPS obrigatório
4. **Espaço**: Mínimo 50MB

### Passo 2: Upload dos Arquivos
```bash
# Estrutura a ser enviada:
/
├── index.html
├── .htaccess
├── robots.txt
├── sitemap.xml
├── manifest.json
├── config.json
├── integrity-check.html
└── assets/
    ├── css/style.css
    ├── js/main.js
    ├── js/portfolio-data.js
    └── images/
        ├── profile.jpg
        ├── portfolio/
        └── software/
```

### Passo 3: Configuração do Servidor
1. **Ativar .htaccess**: Certifique-se que o Apache permite override
2. **Configurar SSL**: Redirecionar HTTP para HTTPS
3. **Testar compressão**: Verificar se GZIP está ativo
4. **Configurar cache**: Headers de cache devem estar funcionando

### Passo 4: Verificação Pós-Deploy
1. Acesse `seudominio.com/integrity-check.html`
2. Verifique se todos os itens estão ✅ SUCESSO
3. Teste a responsividade em diferentes dispositivos
4. Verifique velocidade no Google PageSpeed Insights
5. Teste formulário de contato

## 🔧 Configurações Específicas por Provedor

### cPanel/Hostinger/GoDaddy
1. Faça upload via File Manager ou FTP
2. Extraia arquivos no diretório `public_html`
3. Verifique se .htaccess está visível (mostrar arquivos ocultos)

### Netlify/Vercel
1. Conecte repositório Git
2. Configure build command: `# Não necessário (site estático)`
3. Configure publish directory: `./`

### GitHub Pages
1. Renomeie `index.html` se necessário
2. Configure custom domain
3. Ative HTTPS nas configurações

## 🚨 Solução de Problemas Comuns

### Problema: Imagens não carregam
**Solução**: Verifique caminhos relativos e case-sensitive

### Problema: CSS não aplica
**Solução**: Verifique se .htaccess permite compressão

### Problema: JavaScript não funciona
**Solução**: Verifique console do navegador para erros

### Problema: Formulário não envia
**Solução**: Configure processamento PHP ou serviço de formulário

## 📊 Otimizações Pós-Deploy

### SEO
- [ ] Configurar Google Search Console
- [ ] Submeter sitemap.xml
- [ ] Configurar Google Analytics
- [ ] Verificar meta tags

### Performance
- [ ] Testar no Google PageSpeed Insights
- [ ] Configurar CDN se necessário
- [ ] Otimizar imagens adicionais
- [ ] Monitorar Core Web Vitals

### Segurança
- [ ] Configurar firewall
- [ ] Ativar backup automático
- [ ] Monitorar logs de acesso
- [ ] Configurar SSL/TLS

## 📞 Suporte

Se encontrar problemas durante o deploy:

1. **Verificação Automática**: Acesse `/integrity-check.html`
2. **Logs do Servidor**: Verifique error logs do Apache
3. **Console do Navegador**: F12 → Console para erros JavaScript
4. **Contato**: contato.pedroboninivfx@gmail.com

## 🎯 Métricas de Sucesso

Após o deploy, o site deve atingir:
- **Lighthouse Performance**: 90+
- **Lighthouse SEO**: 95+
- **Lighthouse Accessibility**: 90+
- **Lighthouse Best Practices**: 95+
- **Tempo de carregamento**: < 3 segundos
- **Mobile-friendly**: 100%

---

**✨ Boa sorte com o deploy!**

*Última atualização: 27/01/2025*