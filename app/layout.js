import '../styles/globals.css';
import '../styles/home.css';
import '../styles/dashboard.css';
export const metadata={title:'MediCare Premium — Medical Service Website',description:'Premium medical services, specialist doctors, health packages and online appointment booking with MongoDB backend and admin dashboard.'};
export default function RootLayout({children}){return <html lang="en"><body>{children}</body></html>;}
