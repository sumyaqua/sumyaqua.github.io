# GitHub-д хуулах заавар

## Шаардлагатай програмууд
1. **Git** - https://git-scm.com/download/win
2. **GitHub account** - https://github.com/signup

## Хуулах алхамууд:

### 1. Git суулгах
- Git-ийг дээрх линкээс татаж суулгана уу
- Command Prompt/PowerShell нээж `git --version` гэж шалгана уу

### 2. Repository үүсгэх
1. GitHub дээр нэвтэрнэ
2. "New repository" товч дарна
3. Repository нэр: `valentine-website`
4. Public сонгоод "Create repository" дарна

### 3. Commands ажиллуулах
```bash
# Terminal/Command Prompt нээж дараах командыг ажиллуулна:
cd "C:\Users\user\CascadeProjects\valentine-website"

git init
git add .
git commit -m "Initial commit - Valentine's Day Website"
git branch -M main
git remote add origin https://github.com/[YOUR_USERNAME]/valentine-website.git
git push -u origin main
```

### 4. GitHub Pages идэвхжүүлэх
1. Repository-нхээ "Settings" рүү ороод
2. "Pages" хэсэг рүү ороод
3. Source: "Deploy from a branch" сонгоно
4. Branch: "main" ба "/ (root)" сонгоод "Save" дарна

### 5. Вэбсайт харах
Таны вэбсайт: `https://[YOUR_USERNAME].github.io/valentine-website/`

### 6. Домайн тохируулах (заавал биш)
1. **Үнэгүй домайн:**
   - Freenom: `yourname.tk`, `yourname.ml` г.м.
   - Регистрээс домайн аваад GitHub Pages руу зааж өгнө

2. **Домайн холбох:**
   ```
   # Repository-д CNAME файл үүсгэх:
   echo "yourdomain.com" > CNAME
   git add CNAME
   git commit -m "Add custom domain"
   git push
   ```

3. **DNS тохиргоо:**
   - Domain provider дээр DNS settings рүү ороод
   - A record: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - CNAME record: `www` -> `[YOUR_USERNAME].github.io`

### 7. Охиндоо линк илгээх
Вэбсайт дээрх "Share" товч ашиглан:
- WhatsApp, Messenger, Telegram-р шууд илгээх
- Хайрын мессеж хамт хуулбарлах
- QR код үүсгэх боломж
2. "Pages" хэсэг рүү ороод
3. Source: "Deploy from a branch" сонгоно
4. Branch: "main" ба "/ (root)" сонгоод "Save" дарна

### 5. Вэбсайт харах
Таны вэбсайт: `https://[YOUR_USERNAME].github.io/valentine-website/`

## Тэмдэглэл
- `[YOUR_USERNAME]` байрт өөрийн GitHub хэрэглэгчийн нэрийг бичнэ үү
- Эхний удаа push хийхэд GitHub credentials асуух болно
