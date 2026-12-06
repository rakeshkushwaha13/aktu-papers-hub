# AKTU Papers Hub (GitHub Pages)

B.Tech unit-wise PYQ website. Static site: no server needed.

## 1. GitHub par daalne ke steps
1. github.com par naya **public repository** banaiye (jaise `aktu-papers-hub`).
2. Is ZIP ke andar ki **saari files aur folders** repository mein upload kijiye (Add file > Upload files). `index.html` repository ke sabse upar (root) mein honi chahiye.
3. Repository mein **Settings > Pages** kholiye. Source: **Deploy from a branch**, Branch: **main**, folder: **/ (root)**. Save kijiye.
4. 1 se 2 minute baad aapki site `https://YOUR-USERNAME.github.io/YOUR-REPO/` par chalu ho jayegi.

## 2. Site ka asli link set karna (Google ke liye zaroori)
Apna link aane ke baad computer par yeh chalaiye:
`python set_url.py https://aapka-naam.github.io/aapka-repo/`
Yeh `index.html`, `sitemap.xml` aur `robots.txt` mein link badal deta hai. Phir in teen files ko dobara upload kijiye. (Python na ho to teeno files mein `https://YOUR-USERNAME.github.io/YOUR-REPO/` ko haath se badal dijiye.)

## 3. Google search mein laana
1. search.google.com/search-console kholiye, **URL prefix** mein apna link daaliye aur verify kijiye.
2. **Sitemaps** mein `sitemap.xml` submit kijiye.
3. Upar search bar mein apna link daal kar **Request indexing** dabaiye.
Google par aane mein kuch din se kuch hafte lag sakte hain.

## 4. PDF kaise jodein
Har subject ka folder pehle se bana hua hai: `pdfs/<branch>/sem<N>/<subject>/`
Branch folders: `common` (sem 1 aur 2), `cse`, `it`, `aiml`, `ece`, `ee`, `me`, `ce`.
Folder ke andar PDF in naamo se rakhiye (chhote akshar mein):
`syllabus.pdf  quantum.pdf  unit1.pdf  unit2.pdf  unit3.pdf  unit4.pdf  unit5.pdf  pyq.pdf`
Jis PDF ki file hogi, website par uska button apne aap hara/golden ho jata hai (GitHub Pages par site repository ki list khud padh leti hai, koi list banane ki zaroorat nahi). Naam bilkul chhote akshar mein rakhiye, jaise `unit1.pdf`, `Unit1.pdf` nahi.
Misal: `pdfs/cse/sem3/data-structures/unit1.pdf`
GitHub website se ek file 25 MB tak upload hoti hai.

## 5. AKTU notification (bell)
`notices.json` file badaliye. Format:
`[{"id": 1, "t": "Notice ka title", "u": "https://aktu.ac.in/...", "d": "05 Dec 2026"}]`
`id` har naye notice ke liye bada number rakhiye (jaise 2, 3...). `u` (link) optional hai aur `https://` se shuru hona chahiye.

## 6. Admin mode (website se PDF upload/delete)
1. GitHub par token banaiye: Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token. Repository access: **sirf aktu-papers-hub**. Permissions: **Contents: Read and write**.
2. Website ka link kholiye aur aakhir mein `#admin` lagaiye: `https://rakeshkushwaha13.github.io/aktu-papers-hub/#admin`
3. Token paste karke **Unlock** dabaiye. Sabse neeche **Admin panel** dikhega, jo sirf aapko dikhta hai.
4. Branch, semester, subject aur Unit/PYQ chuniye, PDF drop kijiye aur **Upload PDF** dabaiye. 1 se 2 minute baad site par button hara ho jata hai.
5. Delete ke liye usi panel mein subject ki list se **Delete** dabaiye (do baar).
Token kisi ko mat dijiye. Public computer par "Keep me unlocked" mat chuniye.

## Zaroori baatein
- Sign in sirf us browser mein save hota hai. Yeh asli lock nahi hai: PDF ka seedha link jis ke paas ho woh bina sign in kholl sakta hai. Public GitHub repository ki sab PDFs sabko dikhti hain.
- Sirf wahi PDF upload kijiye jise share karna theek ho.
