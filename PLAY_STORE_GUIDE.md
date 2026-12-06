# AKTU Papers Hub: App aur Play Store guide

## Kya ban gaya hai
Website ab ek **installable app (PWA)** hai. Phone ya tablet par install hone par home screen par icon aata hai, bina address bar ke poori screen mein khulta hai, aur pehle khuli hui PDFs bina internet ke bhi chalti hain.

Maine **Play Store par upload nahi kiya hai**, aur yahan koi `.apk` ya `.aab` file bhi nahi bani. Iske liye aapka Google Play developer account chahiye, aur file PWABuilder se banti hai (steps neeche hain).

## Step 1: GitHub par naye files daaliye
Repository mein ye files upload kijiye (purani ki jagah):
- `index.html`
- `manifest.webmanifest`, `sw.js`, `offline.html`, `privacy.html`
- `assets/` mein ye naye icons: `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `shot-narrow.png`, `shot-wide.png` (purane `logo.png` aur `campus.jpg` waise hi rehne dein)

**Zaroori:** `privacy.html` kholkar `YOUR-EMAIL@example.com` ko apne asli email se badaliye. Play Store ko privacy policy ka link aur contact email chahiye.

## Step 2: Phone ya tablet par install karna (turant)
- **Android (Chrome):** site kholiye. Hero mein **Install App** button aayega, use dabaiye. Ya Chrome menu (teen dot), phir **Install app** / **Add to Home screen**.
- **iPhone / iPad (Safari):** Share button, phir **Add to Home Screen**.
- **Laptop (Chrome/Edge):** address bar mein install icon, ya **Install App** button.

## Step 3: Dost-yaaron ko APK bhejna (Play Store ke bina)
1. **pwabuilder.com** kholiye. Link daaliye: `https://rakeshkushwaha13.github.io/aktu-papers-hub/` aur **Start** dabaiye.
2. **Package for stores**, phir **Android**.
3. Package ID jaise `io.github.rakeshkushwaha13.aktupapershub`, app name `AKTU Papers Hub`. **Generate** dabaiye.
4. Download hui zip mein `.apk` (seedha install), `.aab` (Play Store ke liye) aur **signing key (keystore)** milti hai. **Keystore aur password sambhal kar rakhiye.** Isse hi future updates sign hote hain.
5. `.apk` ko WhatsApp se bhej kar phone mein install kar sakte hain (phone mein "Install unknown apps" allow karna padta hai).

## Step 4: Play Store par daalna
1. **play.google.com/console** par developer account banaiye (ek baar ka $25 fees, pehchaan verify hoti hai).
2. **Create app**: naam `AKTU Papers Hub`, Free, App (Game nahi).
3. **Production** ya testing track mein PWABuilder wali `.aab` file upload kijiye.
4. **Store listing:** neeche diya text use kijiye. Icon: `play-store/app-icon-512.png`. Feature graphic: `play-store/feature-graphic-1024x500.png`. Phone screenshots: `play-store/screenshots/` (4 files, 1080x1920).
5. **Privacy policy URL:** `https://rakeshkushwaha13.github.io/aktu-papers-hub/privacy.html`
6. **App content:** category Education, contains ads: No, target age: 13+ ya 18+ (bachchon ke liye nahi). Content rating form bharaiye.
7. **Data safety:** app khud koi data server par nahi bhejta (sign in sirf phone mein save hota hai), isliye "No data collected" chun sakte hain. Form ke sawal Play Console mein dhyan se padhiye aur apne hisaab se bharaiye.
8. Submit kijiye. Review mein kuch din lag sakte hain.
9. **Nayi personal developer accounts ke liye** Google kabhi kabhi production se pehle kuch testers ke saath closed testing maangta hai. Console mein jo current rule dikhe wahi maniye.

## Address bar hatana (Digital Asset Links)
Play Store wali app mein upar address bar tab tak dikhega jab tak Google ko ye pata na chale ki site aapki hai. Iske liye:
1. GitHub par ek naya repository banaiye jiska naam bilkul `rakeshkushwaha13.github.io` ho.
2. Usme `.well-known/assetlinks.json` file banaiye. Uska content PWABuilder ya Play Console (App signing, SHA-256 fingerprint) se milta hai.
3. Ek khali `.nojekyll` file bhi daaliye.

## Zaroori jokhim (Play Store reject ho sakta hai)
- **AKTU ka naam aur logo:** app AKTU ka official app nahi hai. Site ke footer aur privacy page par "Unofficial, not affiliated" likha hai. Ise hatana mat. Phir bhi Play "impersonation" ke naam par reject kar sakta hai.
- **Quantum aur kitabon ki PDF:** copyright wali PDF daalne par publisher Play Store ya GitHub se shikayat kar sakta hai. Isse app band ho sakti hai. Sirf wahi PDF daaliye jinko share karne ki aapko ijazat ho.
- App site se hi chalti hai, isliye GitHub par kuch badalte hi app mein bhi badal jata hai.

## Store listing text
**App name:** AKTU Papers Hub

**Short description (80 akshar tak):**
B.Tech PYQ, syllabus and unit-wise PDFs for all AKTU branches

**Full description:**
AKTU Papers Hub is a free study helper for B.Tech students.

Choose your branch, year and semester, then open the subject you need. Every subject has Syllabus, Quantum, Unit 1 to Unit 5 and previous year question papers (PYQ), all in one place. Read the PDF or download it.

Features:
- Branches: CSE, IT, AI and ML, ECE, EE, ME and Civil
- Semester 1 to 8, five subjects in each semester
- Fast subject search
- Quick links to AKTU website, circulars and OneView result
- Works on phones and tablets, and opened PDFs work offline

This is an unofficial student resource. It is not affiliated with Dr. A.P.J. Abdul Kalam Technical University (AKTU).
