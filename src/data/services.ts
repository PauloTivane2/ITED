// The previous public programme is shown as unconfirmed until the CMS has entries.
export const previousProgramme = [
  { day: 'Segunda-feira', name: 'Intercessão', time: '17:00' },
  { day: 'Quinta-feira', name: 'Ensino', time: '17:30' },
  { day: 'Sexta-feira', name: 'Mulheres', time: '16:00' },
  { day: 'Sábado', name: 'Jejum e Libertação', time: '09:00' },
  { day: 'Domingo', name: 'Culto de manhã', time: '09:00' },
].map((service, order) => ({ ...service, order, description: '', _id: 'ited-service-' + order }));
