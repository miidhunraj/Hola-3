// Vercel Node serverless webhook. Disabled unless explicitly configured.
import { createHmac, timingSafeEqual } from 'node:crypto';
export const config = { api: { bodyParser: false } };
const env = process.env;
export default async function handler(req,res) {
 if(req.method==='GET'){
  const q=req.query;
  if(env.WA_VERIFY_TOKEN && q['hub.mode']==='subscribe' && q['hub.verify_token']===env.WA_VERIFY_TOKEN) return res.status(200).send(q['hub.challenge']);
  return res.status(403).end();
 }
 if(req.method!=='POST') return res.status(405).end();
 if(!env.WA_APP_SECRET) return res.status(503).end();
 const chunks=[]; let size=0;
 for await(const chunk of req){size+=chunk.length;if(size>1048576)return res.status(413).end();chunks.push(chunk);}
 const raw=Buffer.concat(chunks);
 const expected=Buffer.from('sha256='+createHmac('sha256',env.WA_APP_SECRET).update(raw).digest('hex'));
 const supplied=Buffer.from(String(req.headers['x-hub-signature-256']||''));
 if(expected.length!==supplied.length||!timingSafeEqual(expected,supplied))return res.status(403).end();
 if(env.WA_ENABLED!=='true')return res.status(200).end();
 if(!env.WA_ACCESS_TOKEN||!env.WA_PHONE_ID||!env.WA_GRAPH_VERSION||!env.HOLA_MENU_URL)return res.status(503).end();
 try{
 const body=JSON.parse(raw.toString());
 for(const entry of body.entry||[])for(const change of entry.changes||[]){
 const value=change.value||{};
 if(String(value.metadata?.phone_number_id)!==env.WA_PHONE_ID)continue;
 for(const msg of value.messages||[]){
 if(msg.type!=='text'||!/^\s*(hi|hello|hey|menu|hola)\s*$/i.test(msg.text?.body||''))continue;
 const hour=Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',hourCycle:'h23'}).format(new Date()));
 const open=Number(env.HOLA_OPEN_HOUR),close=Number(env.HOLA_CLOSE_HOUR);
 const configured=env.HOLA_OPEN_HOUR!==undefined&&env.HOLA_CLOSE_HOUR!==undefined&&Number.isInteger(open)&&Number.isInteger(close)&&open>=0&&open<24&&close>=0&&close<24&&open!==close;
 const active=configured&&(open<close?hour>=open&&hour<close:hour>=open||hour<close);
 const text=configured&&!active?'Thanks for messaging Hola Brownie! We are currently closed. You can still explore our menu.':'Welcome to Hola Brownie! Explore our menu and order your favourite treats.';
 const response=await fetch('https://graph.facebook.com/'+env.WA_GRAPH_VERSION+'/'+env.WA_PHONE_ID+'/messages',{method:'POST',headers:{Authorization:'Bearer '+env.WA_ACCESS_TOKEN,'Content-Type':'application/json'},body:JSON.stringify({messaging_product:'whatsapp',to:msg.from,type:'interactive',interactive:{type:'cta_url',body:{text},action:{name:'cta_url',parameters:{display_text:'Explore Menu',url:env.HOLA_MENU_URL}}}})});
 if(!response.ok)return res.status(502).end();
 }
 }
 return res.status(200).end();
 }catch{return res.status(500).end();}
}
