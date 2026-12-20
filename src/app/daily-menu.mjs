const dayLength=86_400_000;
// A ordem alterna famílias de jogos; cada rodada usa uma fase intermediária já testada.
const rotation=Object.freeze([
  '28','25','21','27','06','29','01','07','20','03','13',
  '08','02','22','10','17','23','26','04','30','24',
]);
const phaseCycle=Object.freeze([2,4,3,6,5,7]);

export function dailyPuzzle(date=new Date()) {
  const stamp=date.toISOString().slice(0,10);
  const day=Math.floor(date.getTime()/dayLength);
  const modulus=rotation.length*phaseCycle.length;
  const index=((day%modulus)+modulus)%modulus;
  const id=rotation[index%rotation.length];
  return {id,phase:phaseCycle[Math.floor(index/rotation.length)],date:stamp,key:`${id}:daily:${stamp}`};
}

export function dailyFromKey(key) {
  const match=/^\d{2}:daily:(\d{4}-\d{2}-\d{2})$/.exec(key);
  if(!match) return null;
  const date=new Date(match[1]+'T00:00:00Z');
  if(!Number.isFinite(date.getTime())) return null;
  const daily=dailyPuzzle(date);
  // Rejeita datas normalizadas pelo Date e IDs que não correspondem àquele dia.
  return daily.key===key?daily:null;
}

export function resumeCandidateKeys(save) {
  // O save antigo não tinha ordem de visitas; sua ordem de criação é um fallback.
  return [...new Set([save.active,...(save.recentSessions??[]),...Object.keys(save.sessions).reverse()])]
    .filter(key=>save.sessions[key]?.undo?.length>0);
}

export function rememberSession(save,key) {
  save.recentSessions=[key,...save.recentSessions.filter(previous=>previous!==key)].slice(0,24);
}
