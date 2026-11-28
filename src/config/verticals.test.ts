import { describe, expect, it } from 'vitest';
import { verticals } from './verticals';
describe('Verticals', () => {
 it('covers the ten requested business sectors', () => { expect(Object.values(verticals).map(v => v.name)).toEqual(['Odontologia','Medicina','Veterinária','Fisioterapia','Psicologia','Estética e Beleza','Restaurante','Padaria','Loja','Serviços Técnicos']); });
 it('uses tutor instead of patient for veterinary businesses', () => { expect(verticals.veterinaria.labels.cliente).toBe('Tutor'); });
 it('uses sessions for psychology and physiotherapy', () => { expect(verticals.psicologia.labels.agendamento).toBe('Sessão'); expect(verticals.fisioterapia.labels.agendamento).toBe('Sessão'); });
 it('uses reservations for restaurants', () => { expect(verticals.restaurante.labels.agendamento).toBe('Reserva'); });
 it('uses untimed orders for bakeries', () => { expect(verticals.padaria.timed).toBe(false); expect(verticals.padaria.labels.agenda).toBe('Encomendas'); });
 it('hides the disabled agenda module in shops', () => { expect(verticals.loja.modules.includes('agenda')).toBe(false); });
});
