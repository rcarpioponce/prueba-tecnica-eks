import { getClientIp } from '../src/interfaces/helpers/get-client-ip.helper';
describe('getClientIp', () => {
  it('devuelve la IP del header x-forwarded-for (string)', () => {
    const req: any = { headers: { 'x-forwarded-for': '1.2.3.4, 5.6.7.8' }, socket: { remoteAddress: '9.9.9.9' } };
    expect(getClientIp(req)).toBe('1.2.3.4');
  });
  it('devuelve la IP del header x-forwarded-for (array)', () => {
    const req: any = { headers: { 'x-forwarded-for': ['2.2.2.2', '3.3.3.3'] }, socket: { remoteAddress: '9.9.9.9' } };
    expect(getClientIp(req)).toBe('2.2.2.2');
  });
  it('devuelve la IP de socket.remoteAddress si no hay x-forwarded-for', () => {
    const req: any = { headers: {}, socket: { remoteAddress: '8.8.8.8' } };
    expect(getClientIp(req)).toBe('8.8.8.8');
  });
  it('devuelve string vacío si no hay IP', () => {
    const req: any = { headers: {}, socket: {} };
    expect(getClientIp(req)).toBe('');
  });
});
