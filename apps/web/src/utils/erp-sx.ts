export function evaluateOrder(received:number, quarantined:number, extraHours:number) {
  if (![received,quarantined,extraHours].every(Number.isFinite) || !Number.isInteger(received) || !Number.isInteger(quarantined)
     || received<0 || received>10000 || quarantined<0 || quarantined>received || extraHours<0 || extraHours>24 || !Number.isInteger(extraHours*10)) {
    throw new RangeError('Kiểm tra lượng đầu vào và số giờ.');
  }
  const kg=received-quarantined;
  const capacity=(add:number,hours:number)=>100+Math.min(900,Math.floor((1200+add)/2),800+Math.round(hours*100));
  const amounts=[capacity(0,0),capacity(kg,0),capacity(0,extraHours),capacity(kg,extraHours)];
  return {amounts,gap:1000-amounts[3],missingKg:Math.max(0,600-kg),missingHours:Math.max(0,Math.round((1-extraHours)*10)/10)};
}
