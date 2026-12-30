import {MongoClient,ObjectId} from 'mongodb';
const uri=process.env.MONGODB_URI;
let clientPromise;
if(uri){const client=new MongoClient(uri);clientPromise=client.connect();}
// Demo fallback keeps the deployed portfolio usable before Atlas env vars are added.
// As soon as MONGODB_URI is set, all reads/writes go to MongoDB collections.
globalThis.__medicalAppointments=globalThis.__medicalAppointments||[
{id:'demo-1',name:'Sample Patient',phone:'01700000000',email:'patient@example.com',service:'Cardiology',doctor:'Dr Ayesha Rahman',date:'2027-01-05',time:'10:00 AM',message:'Demo appointment — delete from admin.',status:'Pending',createdAt:new Date().toISOString()}];
export async function getDb(){if(!uri)return null;const client=await clientPromise;return client.db(process.env.MONGODB_DB||'premium_medical_service');}
export const mongoConfigured=Boolean(uri);
function clean(doc){if(!doc)return doc;const {_id,...rest}=doc;return {id:String(_id||rest.id),...rest};}
export async function listAppointments(){const db=await getDb();if(!db)return [...globalThis.__medicalAppointments].sort((a,b)=>b.createdAt.localeCompare(a.createdAt));const rows=await db.collection('appointments').find({}).sort({createdAt:-1}).limit(200).toArray();return rows.map(clean);}
export async function createAppointment(data){const doc={...data,status:'Pending',createdAt:new Date().toISOString()};const db=await getDb();if(!db){const saved={id:'appt-'+Date.now(),...doc};globalThis.__medicalAppointments.unshift(saved);return saved;}const result=await db.collection('appointments').insertOne(doc);return {id:String(result.insertedId),...doc};}
export async function updateAppointment(id,status){const db=await getDb();if(!db){const item=globalThis.__medicalAppointments.find(x=>x.id===id);if(item)item.status=status;return item||null;}await db.collection('appointments').updateOne({_id:new ObjectId(id)},{$set:{status,updatedAt:new Date().toISOString()}});return clean(await db.collection('appointments').findOne({_id:new ObjectId(id)}));}
export async function deleteAppointment(id){const db=await getDb();if(!db){globalThis.__medicalAppointments=globalThis.__medicalAppointments.filter(x=>x.id!==id);return true;}const r=await db.collection('appointments').deleteOne({_id:new ObjectId(id)});return r.deletedCount>0;}
