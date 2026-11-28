import re,json
P=json.load(open('src/pieces.json'))
chess=open('node_modules/chess.js/dist/cjs/chess.js').read().replace('//# sourceMappingURL=chess.js.map','')
chess='var Chess=(function(){var module={exports:{}};var exports=module.exports;\n'+chess+'\nreturn module.exports.Chess;})();\n'
data='const PIECES='+json.dumps(P)+';\n'+'\n'.join(open('src/'+f+'.js').read() for f in ['openings1','openings2','traps'])
h=open('src/app.html').read()
for k,v in [('/*CHESSJS*/',chess),('/*ENGINE*/',open('src/engine.js').read()),('/*DATA*/',data),('/*APP*/',open('src/app.js').read())]:
    assert '</script' not in v.lower(),k
    h=h.replace(k,v,1)
open('index.html','w').write(h)
print(len(h))

import shutil
# archivos para GitHub Pages en la raíz: index.html + manifest + sw + iconos
for f in ['manifest.json','sw.js']: shutil.copy('web/'+f,f)
shutil.copytree('web/icons','icons',dirs_exist_ok=True)
shutil.copytree('web/sf','sf',dirs_exist_ok=True)
