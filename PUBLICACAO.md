# Publicação automática (GitHub Actions → HostGator)

O workflow `.github/workflows/publicar.yml` roda a cada push na `main` que mude o site (ou manualmente em **Actions → Publicar site → Run workflow**).
Ele monta o `dist/`, confere que `index.html` e `index_mobile.html` são idênticos, guarda um backup do que estava no ar (artefato do workflow, 30 dias), envia os 6 arquivos por FTPS e confere o site no ar.
Nunca apaga nada do servidor e nunca envia o `.htaccess`.

## Configuração (uma vez)

1. **cPanel → Contas FTP:** crie uma conta só para o site, com diretório `public_html` (ou `public_html/toth-deploy`, se preferir uma pasta própria). Anote servidor, usuário e senha. A senha só vai para o GitHub, nunca para o chat.
2. **GitHub → Settings → Secrets and variables → Actions → Secrets:**
   - `FTP_SERVER`: por exemplo `ftp.tothambiental.com.br`
   - `FTP_USERNAME`: usuário da conta FTP
   - `FTP_PASSWORD`: senha da conta FTP
3. **(Opcional) Variables:**
   - `FTP_DIR`: pasta remota. Padrão `/` (a conta `github-deploy` já entra direto no `public_html`). Só mude se a conta FTP entrar em outra pasta.
   - `FTP_VERIFY_CERT`: `yes` (padrão) ou `no` se o certificado do servidor FTP não bater com o nome do host.
4. **(Recomendado) Settings → Environments → `producao`:** marque *Required reviewers* com o seu usuário. Assim, cada publicação espera a sua aprovação.
5. Rode **Actions → Publicar site → Run workflow** e confira `https://tothambiental.com.br/?v=1`.

Enquanto os segredos não existirem, o workflow apenas avisa e não publica (não falha).

## Desfazer
Reverta o commit na `main` (`git revert`) e o workflow publica a versão anterior. O backup do HTML que estava no ar fica em **Actions → execução → Artifacts**.
