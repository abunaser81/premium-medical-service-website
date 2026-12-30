import crypto from 'crypto';
import {cookies} from 'next/headers';
const secret=()=>process.env.AUTH_SECRET||'change-this-secret-in-production';
export const adminEmail=()=>process.env.ADMIN_EMAIL||'admin@medicare.example';
export function checkAdmin(email,password){return email?.trim().toLowerCase()===adminEmail().toLowerCase()&&password===(process.env.ADMIN_PASSWORD||'Admin@12345');}
export function makeToken(){const payload=Buffer.from(JSON.stringify({email:adminEmail(),role:'admin',exp:Date.now()+1000*60*60*8})).toString('base64url');const sig=crypto.createHmac('sha256',secret()).update(payload).digest('base64url');return payload+'.'+sig;}
export function verifyToken(token){try{if(!token)return null;const [payload,sig]=token.split('.');const expected=crypto.createHmac('sha256',secret()).update(payload).digest('base64url');if(sig!==expected)return null;const data=JSON.parse(Buffer.from(payload,'base64url').toString());return data.exp>Date.now()&&data.role==='admin'?data:null;}catch{return null;}}
export function currentAdmin(){return verifyToken(cookies().get('medical_admin')?.value);}
export const cookieOptions={httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',path:'/',maxAge:60*60*8};
