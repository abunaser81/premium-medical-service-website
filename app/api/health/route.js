import {NextResponse} from 'next/server';
import {getDb,mongoConfigured} from '../../../lib/db';
export const dynamic='force-dynamic';
export async function GET(){let mongo='not-configured';if(mongoConfigured){try{const db=await getDb();await db.command({ping:1});mongo='connected';}catch{mongo='error';}}return NextResponse.json({ok:true,service:'premium-medical-service-website',database:mongo,time:new Date().toISOString()});}
