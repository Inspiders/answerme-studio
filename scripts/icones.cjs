const fs = require('node:fs/promises')
const path = require('node:path')
async function run() {
  const [file, dest] = process.argv.slice(2)
  if (!file || !dest) throw Error('Indica o SVG e uma nova pasta de saída.')
  const sharp = require(require.resolve('sharp', {paths:[process.cwd()]}))
  const svg = await fs.readFile(file)
  const meta = await sharp(svg).metadata()
  if (meta.format !== 'svg') throw Error('Escolhe um SVG.')
  const sizes = [16,32,48,180,192,512]
  const png = await Promise.all(sizes.map(n=>sharp(svg,{density:Math.min(2400,Math.max(72,Math.ceil(72*n/Math.max(meta.width,meta.height))))}).resize(n,n,{fit:'contain',background:'#00000000'}).png().toBuffer()))
  const header = Buffer.alloc(6+3*16)
  header.writeUInt16LE(1,2)
  header.writeUInt16LE(3,4)
  let offset = header.length
  for(let i=0;i<3;i++){
    const j=6+16*i
    header[j]=header[j+1]=sizes[i]
    header.writeUInt16LE(1,j+4)
    header.writeUInt16LE(32,j+6)
    header.writeUInt32LE(png[i].length,j+8)
    header.writeUInt32LE(offset,j+12)
    offset+=png[i].length
  }
  await fs.mkdir(dest)
  const write=(name,bytes)=>fs.writeFile(path.join(dest,name),bytes,{flag:'wx'})
  await write('favicon.svg',svg)
  await write('favicon.ico',Buffer.concat([header,...png.slice(0,3)]))
  for(const [i,n] of sizes.entries()) await write('icon-'+n+'.png',png[i])
  const icons=[192,512].map(n=>({src:'icon-'+n+'.png',sizes:n+'x'+n,type:'image/png'}))
  await write('manifest-icons.json',JSON.stringify({icons},null,2))
}
run().catch(e=>{ console.error(e.message);process.exitCode=1 })
