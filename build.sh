set -e
npx --yes esbuild@0.28.2 main.js --bundle --minify --outfile=bundle.js
node -e "let fs=require('fs');fs.writeFileSync('index.html',fs.readFileSync('page.html','utf8').replace('/*BUNDLE*/',()=>fs.readFileSync('bundle.js','utf8')))"
