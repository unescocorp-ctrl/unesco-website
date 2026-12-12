// Build-time verification only. Never read a private key.
import { createHash, createPublicKey, verify } from 'node:crypto';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
export function erpRelease(base:string,root=process.cwd()){
  const dir=join(root,'public','updates','erp-san-xuat-ai');
  const file=join(dir,'manifest.json');
  if(!existsSync(file))return {version:base,published:false};
  if(statSync(file).size>16384)throw Error('Tệp mô tả cập nhật quá lớn.');
  const key=createPublicKey(readFileSync(join(root,'keys','erp-san-xuat-ai-public.pem')));
  const {payload,signature}=JSON.parse(readFileSync(file,'utf8'));
  const bytes=Buffer.from(payload,'base64');
  if(key.asymmetricKeyDetails?.namedCurve!=='prime256v1'||!verify('sha256',bytes,key,Buffer.from(signature,'base64')))throw Error('Chữ ký ERP không hợp lệ.');
  const {version,size,sha256}=JSON.parse(bytes.toString('utf8'));
  if(typeof version!=='string'||!/^(0|[1-9][0-9]{0,7})(\.(0|[1-9][0-9]{0,7})){2}$/.test(version)||!Number.isSafeInteger(size)||size<22||size>16777216)throw Error('Sai phiên bản hoặc dung lượng.');
  const current=base.split('.').map(Number);
  const delta=version.split('.').map((n:string,i:number)=>Number(n)-current[i]).find((n:number)=>n!==0)??0;
  if(delta<0)throw Error('Phiên bản thấp hơn bản cài gốc.');
  const zip=join(dir,'ui-'+version+'.zip');
  if(statSync(zip).size!==size||createHash('sha256').update(readFileSync(zip)).digest('hex')!==sha256.toLowerCase())throw Error('Sai tệp cập nhật.');
  return {version,published:true};
}
