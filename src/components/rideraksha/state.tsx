import { createContext, useContext, useState, type ReactNode } from 'react';
import { initialContacts, initialTrips, type Contact, type Trip } from '@/lib/demo';

type ActiveTrip = { vehicle: string; destination: string; contactIds: string[] };
type DemoState = {
  contacts: Contact[];
  addContact: (contact: Contact) => void;
  trips: Trip[];
  activeTrip: ActiveTrip | null;
  startTrip: (trip: ActiveTrip) => void;
  finishTrip: () => void;
  sharing: boolean;
  setSharing: (value: boolean) => void;
  demoMode: boolean;
  setDemoMode: (value: boolean) => void;
};

const DemoContext = createContext<DemoState | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [contacts, setContacts] = useState(initialContacts);
  const [trips, setTrips] = useState(initialTrips);
  const [activeTrip, setActiveTrip] = useState<ActiveTrip | null>(null);
  const [sharing, setSharing] = useState(true);
  const [demoMode, setDemoMode] = useState(true);

  function finishTrip() {
    if (!activeTrip) return;
    setTrips(previous => [
      {
        id: crypto.randomUUID(),
        from: 'Kanpur Station',
        to: activeTrip.destination,
        date: 'Just now',
        fare: 180,
        vehicle: activeTrip.vehicle,
      },
      ...previous,
    ]);
    setActiveTrip(null);
  }

  return (
    <DemoContext.Provider
      value={{
        contacts,
        addContact: contact => setContacts(previous => [...previous, contact]),
        trips,
        activeTrip,
        startTrip: trip => {
          setActiveTrip(trip);
          setSharing(true);
        },
        finishTrip,
        sharing,
        setSharing,
        demoMode,
        setDemoMode,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const state = useContext(DemoContext);
  if (!state) throw new Error('DemoProvider is required');
  return state;
}
