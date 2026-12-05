/* Independent dice competition; shared by Studio preview and public Presence. */
'use strict';
const PresenceRoll=(()=>{
 function select(moves,round,nextEligible,random=Math.random){
  if(!Number.isInteger(round)||round<1)throw Error('Presence round must be a positive integer');
  const roll=max=>1+Math.floor(random()*max);
  const standard=roll(100),rolls=[];
  let highest=standard,tied=[];
  for(const move of moves){
   const max=move.chance; // Existing storage key; now the die size, not a percent.
   if(!Number.isInteger(max)||max<0||max>100)throw Error('Presence die size must be an integer 0–100');
   if(max===0)continue;
   const points=roll(max),cooling=round<(nextEligible[move.asset_no]||0);
   rolls.push({move,points,cooling});
   if(cooling||points<highest)continue;
   if(points>highest){highest=points;tied=[];}
   tied.push(move); // A move wins a tie against Standard.
  }
  const picked=tied.length?tied[tied.length===1?0:Math.floor(random()*tied.length)]:null;
  if(picked)nextEligible[picked.asset_no]=round+picked.cooldown+1;
  return {picked,standard,rolls};
 }
 return Object.freeze({select});
})();
if(typeof module==='object'&&module.exports)module.exports=PresenceRoll;
