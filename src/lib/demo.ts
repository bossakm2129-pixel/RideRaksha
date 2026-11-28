export const SOS_COUNTDOWN = 10;
export const DEMO_DEVIATION_DELAY_MS = 10_000;
export type Contact = { id: string; name: string; relation: string; phone: string; initials: string; tone: string };
export type Trip = { id: string; from: string; to: string; date: string; fare: number; vehicle: string };
export const initialContacts: Contact[] = [
 { id:'mom', name:'Mom', relation:'Your biggest cheerleader', phone:'+91 98765 43210', initials:'M', tone:'' },
 { id:'brother', name:'Brother', relation:'Always a call away', phone:'+91 98765 43211', initials:'B', tone:'brother' },
 { id:'friend', name:'Best Friend', relation:'Your partner in everything', phone:'+91 98765 43212', initials:'A', tone:'friend' },
];
export const initialTrips: Trip[] = [
 {id:'1',from:'Kanpur Station',to:'IIT Kanpur',date:'Today, 10:30 AM',fare:180,vehicle:'UP78 AB 1234'},
 {id:'2',from:'Z Square Mall',to:'Swaroop Nagar',date:'Yesterday, 6:15 PM',fare:120,vehicle:'UP78 CD 5678'},
 {id:'3',from:'IIT Kanpur',to:'Kanpur Station',date:'26 Nov, 9:00 AM',fare:175,vehicle:'UP78 EF 9012'},
];
export function validVehicle(value: string) { return /^[A-Z]{2}\s?\d{1,2}\s?[A-Z]{1,3}\s?\d{4}$/.test(value.trim().toUpperCase()); }
export function validPhone(value: string) { return /^(?:91)?[6-9]\d{9}$/.test(value.replace(/\D/g,'')); }
export function sharingMessage(enabled: boolean, count: number) { return enabled ? `Live location is being shared with ${count} ${count === 1 ? 'contact' : 'contacts'}` : 'Live location sharing is paused'; }
export function pageHead(title: string, description: string) { return { meta:[{title:`${title} | RideRaksha`},{name:'description',content:description},{property:'og:title',content:`${title} | RideRaksha`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}] }; }
