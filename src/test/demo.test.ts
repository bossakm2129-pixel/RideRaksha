import { describe, expect, it } from 'vitest';
import { initialContacts, SOS_COUNTDOWN, DEMO_DEVIATION_DELAY_MS, validVehicle, validPhone, sharingMessage } from '@/lib/demo';
describe('RideRaksha demo safety rules',()=>{
 it('triggers the demo route deviation alert after exactly 10 seconds',()=>expect(DEMO_DEVIATION_DELAY_MS).toBe(10_000));
 it('starts the police auto-call demo at 10 seconds',()=>expect(SOS_COUNTDOWN).toBe(10));
 it('starts with Mom, Brother and Best Friend',()=>expect(initialContacts.map(contact=>contact.name)).toEqual(['Mom','Brother','Best Friend']));
 it('accepts the example vehicle UP78 AB 1234 and rejects invalid plates',()=>{expect(validVehicle('UP78 AB 1234')).toBe(true);expect(validVehicle('invalid')).toBe(false)});
 it('shares with the actual selected contact count',()=>{expect(sharingMessage(true,3)).toBe('Live location is being shared with 3 contacts');expect(sharingMessage(true,1)).toBe('Live location is being shared with 1 contact')});
 it('does not claim location sharing when the toggle is off',()=>expect(sharingMessage(false,3)).toBe('Live location sharing is paused'));
 it('accepts Indian mobile numbers and rejects incomplete numbers',()=>{expect(validPhone('+91 98765 43210')).toBe(true);expect(validPhone('123')).toBe(false)});
});
