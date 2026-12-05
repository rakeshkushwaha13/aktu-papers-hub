# Usage: python set_url.py https://yourname.github.io/your-repo/
import sys
if len(sys.argv)<2: sys.exit("Give your site URL, e.g. python set_url.py https://yourname.github.io/your-repo/")
u=sys.argv[1].rstrip("/")+"/"
for f in ["index.html","sitemap.xml","robots.txt"]:
    t=open(f,encoding="utf-8").read().replace("https://YOUR-USERNAME.github.io/YOUR-REPO/",u)
    open(f,"w",encoding="utf-8").write(t)
print("Done. URL set to",u)
