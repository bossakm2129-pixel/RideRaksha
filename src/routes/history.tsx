import { createFileRoute } from '@tanstack/react-router';
import { ShieldCheck } from 'lucide-react';
import { useDemo } from '@/components/rideraksha/state';
import { PageTitle, TripRow } from '@/components/rideraksha/shared';
import { pageHead } from '@/lib/demo';
export const Route=createFileRoute('/history')({head:()=>pageHead('Your trip history','Look back on your safe arrivals, routes, trip dates and fares.'),component:History});
function History(){const {trips}=useDemo();return <><PageTitle title="Every journey, a safe arrival" subtitle="A little record of the places you've been and the peace of mind along the way."/><div className="mb-6 flex items-center gap-3 rounded-xl bg-success-soft p-5"><ShieldCheck className="text-success"/><div><p className="text-sm font-semibold text-success">{24+trips.length-3} safe trips and counting</p><p className="mt-1 text-xs text-muted-foreground">Your recent journeys are right here.</p></div></div><div className="panel">{trips.map(trip=><TripRow trip={trip} key={trip.id} showFare/>)}</div></>}
