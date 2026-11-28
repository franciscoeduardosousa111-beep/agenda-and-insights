export type Module = 'clientes' | 'agenda' | 'vendas' | 'mensagens' | 'financeiro' | 'ia';
export type Labels = { cliente: string; clientes: string; agendamento: string; agendamentos: string; agenda: string; profissional: string; profissionais: string; atendimento: string; atendimentos: string };
const all: Module[] = ['clientes', 'agenda', 'vendas', 'mensagens', 'financeiro', 'ia'];
function vertical(name: string, client: string, clients: string, booking: string, bookings: string, professional = 'Profissional', professionals = 'Profissionais', modules = all) {
  return { name, modules, labels: { cliente: client, clientes: clients, agendamento: booking, agendamentos: bookings, agenda: 'Agenda', profissional: professional, profissionais: professionals, atendimento: booking, atendimentos: bookings }, timed: true };
}
export const verticals = {
  odontologia: vertical('Odontologia', 'Paciente', 'Pacientes', 'Consulta', 'Consultas', 'Dentista', 'Dentistas'),
  medicina: vertical('Medicina', 'Paciente', 'Pacientes', 'Consulta', 'Consultas', 'Médico', 'Médicos'),
  veterinaria: vertical('Veterinária', 'Tutor', 'Tutores', 'Consulta', 'Consultas', 'Veterinário', 'Veterinários'),
  fisioterapia: vertical('Fisioterapia', 'Paciente', 'Pacientes', 'Sessão', 'Sessões', 'Fisioterapeuta', 'Fisioterapeutas'),
  psicologia: vertical('Psicologia', 'Paciente', 'Pacientes', 'Sessão', 'Sessões', 'Psicólogo', 'Psicólogos', ['clientes', 'agenda', 'mensagens', 'financeiro', 'ia']),
  estetica: vertical('Estética e Beleza', 'Cliente', 'Clientes', 'Procedimento', 'Procedimentos'),
  restaurante: vertical('Restaurante', 'Cliente', 'Clientes', 'Reserva', 'Reservas', 'Recurso', 'Recursos'),
  padaria: { ...vertical('Padaria', 'Cliente', 'Clientes', 'Encomenda', 'Encomendas', 'Responsável', 'Responsáveis'), timed: false, labels: { ...vertical('', 'Cliente', 'Clientes', 'Encomenda', 'Encomendas', 'Responsável', 'Responsáveis').labels, agenda: 'Encomendas' } },
  loja: vertical('Loja', 'Cliente', 'Clientes', 'Visita', 'Visitas', 'Vendedor', 'Vendedores', ['clientes', 'vendas', 'mensagens', 'financeiro', 'ia']),
  servicos: vertical('Serviços Técnicos', 'Cliente', 'Clientes', 'Visita', 'Visitas', 'Técnico', 'Técnicos'),
};
export type VerticalKey = keyof typeof verticals;
export const money = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
