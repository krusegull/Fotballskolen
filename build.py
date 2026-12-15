# Bygger index.html fra src/. Kjør: python3 build.py
import shutil, os
R=os.path.dirname(os.path.abspath(__file__))
s=lambda f:open(os.path.join(R,'src',f),encoding='utf-8').read()
js='\n'.join(s(f) for f in ['data.js','scenes.js','app.js'])
out=s('shell.html').replace('/*PACKCSS*/',s('pack.css')).replace('/*JS*/',js)
open(os.path.join(R,'index.html'),'w',encoding='utf-8').write(out)
shutil.copy(os.path.join(R,'src','data.js'),os.path.join(R,'data.js'))
open('/tmp/fs_app.js','w').write(js)
print('index.html', len(out))
