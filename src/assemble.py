import re
def parts(path,name):
    s=open(path,encoding='utf-8').read()
    x=s[s.index('<x-dc>')+6:s.index('</x-dc>')]
    hm=re.search(r'<helmet>(.*?)</helmet>',x,re.S); helmet=hm.group(1) if hm else ''
    body=x.replace(hm.group(0),'') if hm else x
    js=re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>',s,re.S).group(1)
    js=js.replace('class Component extends DCLogic','window.DC_%s = class extends DCLogic'%name,1)
    return helmet.strip(),body.strip(),js
hm,bm,jm=parts('Main.dc.html','Main'); h3,b3,j3=parts('Model3D.dc.html','Model3D')
# dedupe helmet: keep Main's font links, add Model3D's style only
h3=re.sub(r'<link[^>]*>','',h3)
rt=open('runtime.min.js').read().replace('</script','<\\/script')
html=f'''<!DOCTYPE html>
<html lang="ms">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Galeri Matematik Interaktif · Pn. Farah Ardina</title>
<meta name="description" content="Modul pembelajaran matematik interaktif untuk pelajar diploma TVET: CVA, aras mengikut modul, input formula dan jalan kerja penuh.">
{hm}
{h3}
</head>
<body>
<div id="app"></div>
<template id="tpl-Main">{bm}</template>
<template id="tpl-Model3D">{b3}</template>
<script>{rt}</script>
<script>{jm}</script>
<script>{j3}</script>
<script>DCBoot(["Main","Model3D"],"Main");</script>
</body>
</html>
'''
open('index.html','w',encoding='utf-8').write(html); print(len(html))
