import {NextResponse} from 'next/server';
import {currentAdmin} from '../../../../lib/auth';
import {listAppointments,updateAppointment,deleteAppointment,mongoConfigured} from '../../../../lib/db';
export const dynamic='force-dynamic';
const deny=()=>NextResponse.json({error:'Admin login required.'},{status:401});
export async function GET(){if(!currentAdmin())return deny();const appointments=await listAppointments();return NextResponse.json({appointments,database:mongoConfigured?'mongodb':'demo-memory',stats:{total:appointments.length,pending:appointments.filter(x=>x.status==='Pending').length,confirmed:appointments.filter(x=>x.status==='Confirmed').length,completed:appointments.filter(x=>x.status==='Completed').length}});}
export async function PATCH(req){if(!currentAdmin())return deny();const {id,status}=await req.json();if(!['Pending','Confirmed','Completed','Cancelled'].includes(status))return NextResponse.json({error:'Invalid status.'},{status:400});return NextResponse.json({ok:true,appointment:await updateAppointment(id,status)});}
export async function DELETE(req){if(!currentAdmin())return deny();const {id}=await req.json();return NextResponse.json({ok:await deleteAppointment(id)});}
