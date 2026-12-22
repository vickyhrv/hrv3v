import {createServer} from 'node:http'
import {readdirSync,readFileSync,createReadStream} from 'node:fs'
import {mkdir,writeFile,statfs,rm} from 'node:fs/promises'
import {randomUUID} from 'node:crypto'
import {join,resolve,extname} from 'node:path'
import {fileURLToPath} from 'node:url'

const root=fileURLToPath(new URL('../dist/',import.meta.url))
const files=new Set(readdirSync(root,{recursive:true}).map(x=>'/'+x.replaceAll('\\','/')))
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.woff2':'font/woff2','.pdf':'application/pdf','.webp':'image/webp','.avif':'image/avif','.png':'image/png','.ico':'image/x-icon','.jpg':'image/jpeg','.txt':'text/plain','.xml':'application/xml'}
const port=Number(process.env.PORT||8080)
const origin=process.env.HRV_ORIGIN||'http://127.0.0.1:'+port
const local=/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(origin)
if(!local&&(new URL(origin).origin!==origin||!origin.startsWith('https://')))throw Error('Set HRV_ORIGIN to the public HTTPS origin without a trailing slash')
const inbox=resolve(process.env.HRV_INBOX||'../hrv-private-inbox')
if(inbox.toLowerCase().startsWith(resolve(root).toLowerCase()))throw Error('Inbox must be outside dist')
await mkdir(inbox,{recursive:true,mode:0o700})
let pending=0, allowance=60
setInterval(()=>allowance=60,60000).unref()
async function submit(req,res,path){
  res.setHeader('Content-Type','application/json')
  res.setHeader('Cache-Control','no-store')
  const fail=(code,error)=>res.writeHead(code).end(JSON.stringify({error}))
  if(req.method!=='POST'||req.headers.origin!==origin||req.headers['x-hrv-form']!=='1')return fail(403,'Invalid request.')
  if(pending>=4||allowance<=0)return fail(429,'Please try again in a minute.')
  const size=Number(req.headers['content-length'])
  const job=path==='/api/applications'
  if(!size||size>(job?3300000:48000))return fail(413,'Submission too large.')
  const type=req.headers['content-type']||''
  if(!type.startsWith('multipart/form-data;'))return fail(400,'Invalid submission.')
  pending++
  allowance--
  try{
    const chunks=[]
    for await(const chunk of req)chunks.push(chunk)
    const form=await new Response(Buffer.concat(chunks),{headers:{'Content-Type':type}}).formData().catch(()=>null)
    if(!form)return fail(400,'Invalid submission.')
    const get=k=>typeof form.get(k)==='string'?form.get(k).trim():''
    const name=get('name')||[get('first'),get('last')].filter(Boolean).join(' ')
    const details={received:new Date().toISOString(),name,email:get('email'),message:get('message')}
    if(!name||name.length>320||!details.message||details.message.length>5000||details.email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email))return fail(400,'Check your name, email and message.')
    let pdf
    if(job){
      const role=get('role'),city=get('city'),resume=form.get('resume')
      if(!files.has('/careers/roles/'+role+'/apply/index.html')||!city||city.length>160||get('consent')!=='on')return fail(400,'Check the position, location and consent.')
      if(!(resume instanceof File)||resume.size>3145728)return fail(400,'Select a PDF up to 3 MB.')
      pdf=Buffer.from(await resume.arrayBuffer())
      if(!pdf.subarray(0,5).equals(Buffer.from('%PDF-'))||!pdf.subarray(-1024).includes('%%EOF'))return fail(400,'Select a valid PDF.')
      Object.assign(details,{role,city,consent:true})
    }else Object.assign(details,{company:get('company'),job:get('job'),topic:get('topic')})
    const space=await statfs(inbox)
    if(space.bavail*space.bsize<256*1024*1024)return fail(503,'Please try later.')
    const reference=randomUUID()
    const folder=join(inbox,reference)
    await mkdir(folder,{mode:0o700})
    try{
      if(pdf)await writeFile(join(folder,'resume.pdf'),pdf,{mode:0o600})
      await writeFile(join(folder,'details.json'),JSON.stringify(details,null,2),{mode:0o600})
    }catch(err){
      await rm(folder,{recursive:true,force:true})
      throw err
    }
    res.writeHead(201).end(JSON.stringify({reference}))
  }finally{pending--}
}
async function handle(req,res){
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Referrer-Policy','strict-origin-when-cross-origin')
  res.setHeader('X-Frame-Options','SAMEORIGIN')
  res.setHeader('Content-Security-Policy',"form-action 'self'; base-uri 'self'; object-src 'none'; connect-src 'self'")
  const [url,...query]=req.url.split('?')
  if(url==='/healthz')return res.end('ok\n')
  if(['/api/enquiries','/api/applications'].includes(url))return submit(req,res,url)
  if(!['GET','HEAD'].includes(req.method))return res.writeHead(405).end()
  if(!/^\/[a-zA-Z0-9_.%/$-]*$/.test(url)||url.includes('//')||url.includes('..'))return res.writeHead(404).end()
  const kit=(url.match(/^\/v[23](?=\/|$)/)||[''])[0]
  if(kit&&!extname(url)&&!files.has(url.replace(/\/?$/,'/')+'index.html'))return res.writeHead(301,{Location:kit+'/'}).end()
  const pre=(url.match(/^\/(existing|enhanced)(?=\/|$)/)||[''])[0]
  const has=p=>files.has(pre+p)
  let path=(url.slice(pre.length)||'/').replace(/^\/page3\/(?=[a-z])/,'/').replace(/^\/careers\/job\//,'/careers/roles/')
  if(/^\/service-details\/?$|^\/services\/.+/.test(path))path='/services/'
  if(/^\/newsroom\/(category|tag|post)\//.test(path)&&!has(path.replace(/\/?$/,'/')+'index.html')&&!has(path))path='/newsroom/'
  if(/^\/careers\/(apply|application-success)\/?$/.test(path))path='/careers/'
  if(has(path+'/index.html'))path+='/'
  if(path.startsWith('/careers/roles/')&&!has(path+'index.html')&&!has(path))path='/careers/'
  if(pre&&!extname(path)&&!has(path.endsWith('/')?path+'index.html':path))path='/'
  path=pre+path
  if(path!==url)return res.writeHead(301,{Location:path+(query.length?'?'+query.join('?'):'')}).end()
  if(path.endsWith('/'))path+='index.html'
  const ext=extname(path)
  if(!files.has(path)||!types[ext])return res.writeHead(404).end()
  res.setHeader('Content-Type',types[ext])
  res.setHeader('Cache-Control',ext==='.html'?'no-cache':path.startsWith('/assets/')?'public,max-age=31536000,immutable':'public,max-age=3600')
  if(ext==='.html')return res.end(readFileSync(join(root,path),'utf8').replace('<head>','<head><meta name="hrv-inbox" content="enabled">'))
  createReadStream(join(root,path)).on('error',()=>res.destroy()).pipe(res)
}
createServer({requestTimeout:30000},(req,res)=>handle(req,res).catch(()=>{if(!res.headersSent)res.writeHead(500);res.end()}))
  .listen(port,process.env.HRV_BIND_ADDRESS||'127.0.0.1',()=>console.log('HRV ready on port '+port))

