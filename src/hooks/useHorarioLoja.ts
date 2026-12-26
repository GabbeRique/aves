export function useHorarioLoja() {
  const agora = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
  const diaSemana = agora.getDay(); // 0=dom, 1=seg, ..., 6=sab
  const hora = agora.getHours();
  const minutos = agora.getMinutes();
  const horaDecimal = hora + minutos / 60;

  // Segunda a Sábado: 07:30 às 19:00
  // Domingo: 07:30 às 12:00
  let aberto = false;
  let horarioHoje = '';

  if (diaSemana === 0) {
    // Domingo
    aberto = horaDecimal >= 7.5 && horaDecimal < 12;
    horarioHoje = '07:30 – 12:00';
  } else {
    // Segunda a Sábado
    aberto = horaDecimal >= 7.5 && horaDecimal < 19;
    horarioHoje = '07:30 – 19:00';
  }

  return { aberto, horarioHoje };
}
