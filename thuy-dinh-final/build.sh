#!/bin/bash
# Ghép src/ thành index.html (chỉ cần khi bạn sửa file trong src/)
cd "$(dirname "$0")"
python3 - <<'PY'
r=lambda f:open('src/'+f,encoding='utf-8').read()
js=''.join(r(f)+'\n' for f in ['03-js-art.js','04-js-app.js','05-js-music.js','06-js-teu.js'])
open('index.html','w',encoding='utf-8').write(r('01-head.html')+r('02-body.html')+'\n<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>\n<script>\n'+js+'</script>\n</body>\n</html>\n')
print('Đã tạo index.html')
PY
