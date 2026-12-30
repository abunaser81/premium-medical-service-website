import {NextResponse} from 'next/server';
import {checkAdmin,makeToken,cookieOptions,adminEmail} from '../../../../lib/auth';
export const dynamic='force-dynamic';
export async function POST(req){const {email,password}=await req.json();if(!checkAdmin(email,password))return NextResponse.json({error:'Invalid email or password.'},{status:401});const res=NextResponse.json({ok:true,email:adminEmail(),role:'admin'});res.cookies.set('medical_admin',makeToken(),cookieOptions);return res;}
export async function DELETE(){const res=NextResponse.json({ok:true});res.cookies.set('medical_admin','',{...cookieOptions,maxAge:0});return res;}
