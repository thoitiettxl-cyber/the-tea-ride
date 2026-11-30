#!/usr/bin/env python3
"""Build the JJK-inspired parallel film as one HTML file."""
import os, re, subprocess, sys, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); V = os.path.join(ROOT, "vendor")
OUT = os.path.join(ROOT, "dist", "paper-moon-black-flash.html")
core = open(os.path.join(V, "three.core.min.js")).read(); mod = open(os.path.join(V, "three.module.min.js")).read()
def pairs(body):
    out=[]
    for it in body.split(","):
        it=it.strip()
        if not it: continue
        if " as " in it:
            x,y=[q.strip() for q in it.split(" as ")]; out.append((x,y))
        else: out.append((it,it))
    return out
mc=re.search(r'export\s*\{([^}]*)\}\s*;?\s*$',core.strip()); core_body=core.strip()[:mc.start()]; core_exports=pairs(mc.group(1))
mi=re.search(r'import\s*\{([^}]*)\}\s*from\s*"\./three\.core\.min\.js"\s*;?',mod); imports=pairs(mi.group(1))
reexp=re.search(r'export\s*\{([^}]*)\}\s*from\s*"\./three\.core\.min\.js"\s*;?',mod)
mod_body=mod.replace(mi.group(0),"",1)
if reexp: mod_body=mod_body.replace(reexp.group(0),"",1)
mo=re.search(r'export\s*\{([^}]*)\}\s*;?\s*$',mod_body.strip()); own=pairs(mo.group(1)); mod_body=mod_body.strip()[:mo.start()]
reexported=[n for _,n in pairs(reexp.group(1))] if reexp else []
three=("var THREE=(function(){'use strict';var __core=(function(){'use strict';"+core_body+";return{"+",".join(f"{n}:{l}" for l,n in core_exports)+"};})();"+
 "var __mod=(function(__core){'use strict';var{"+",".join(f"{n}:{l}" for n,l in imports)+"}=__core;"+mod_body+";return{"+",".join([f"{n}:__core.{n}" for n in reexported]+[f"{n}:{l}" for l,n in own])+"};})(__core);return Object.freeze(Object.assign({},__core,__mod));})();")
FILES=[
 "src/00_util.js","src/02_sdf.js","src/04_sculpt.js","src-jjk/06_score.js","src/08_look.js","src/10_sky.js","src-jjk/16_path.js",
 "src-jjk/20_stage.js","src-jjk/40_figures.js","src-jjk/44_curse.js","src-jjk/50_vfx.js","src/80_post.js","src-jjk/85_audio.js","src-jjk/88_film.js","src-jjk/89_player.js","src/90_main.js"]
files=[os.path.join(ROOT,f) for f in FILES]
app=[]
for f in files:
    src=open(f).read(); assert "</script" not in src.lower(), f
    r=subprocess.run(["node","--check",f],capture_output=True,text=True)
    if r.returncode:
        print(f"SYNTAX ERROR in {os.path.basename(f)}:\n{r.stderr.strip()[:900]}"); sys.exit(1)
    app.append(f"// ===== {os.path.relpath(f,ROOT)} =====\n"+src.replace("'use strict';","",1))
joined="'use strict';\n"+"\n".join(app)
with tempfile.NamedTemporaryFile("w",suffix=".js",delete=False) as tf: tf.write(joined)
r=subprocess.run(["node","--check",tf.name],capture_output=True,text=True); os.unlink(tf.name)
if r.returncode: print("SYNTAX ERROR in joined app:\n"+r.stderr.strip()[:1500]); sys.exit(1)
out=open(os.path.join(ROOT,"src-jjk","shell.html")).read().replace("{{THREE}}",three).replace("{{APP}}",joined)
os.makedirs(os.path.dirname(OUT),exist_ok=True); tmp=OUT+f".{os.getpid()}.tmp"; open(tmp,"w").write(out); os.replace(tmp,OUT)
print(f"built {os.path.relpath(OUT,ROOT)} {len(out)/1024:.0f} KB ({len(app)} modules)")
