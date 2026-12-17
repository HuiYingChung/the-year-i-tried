const fs=require('fs'),sharp=require('sharp')
process.chdir(__dirname)
const read=x=>fs.readFileSync(x,'utf8')
;(async()=>{
  const compress=async file=>'data:image/webp;base64,'+(await sharp(file).webp({quality:92,effort:5}).toBuffer()).toString('base64')
  const cover=await compress('cover.png'),scenes=await compress('scenes.png')
  const [prints,spots]=await Promise.all(['mementos.png','stamps.png'].map(compress))
  const scripts=['symbols','score','card','ink','kick','voyage','movie','app','travel','rally','next','stories','history']
  const page=read('page.html').replace('/*CSS*/',()=>read('style.css')+'\n'+read('stories.css')+'\n'+read('history.css')).replace('/*JS*/',()=>scripts.map(k=>read(k+'.js')).join('\n;\n')).replace('ARTWORK',()=>cover).replace('PANELS',()=>scenes).replace('CARDART',()=>prints).replace('STAMPART',()=>spots)
  fs.writeFileSync('../index.html',page)
})()
