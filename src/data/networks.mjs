// Grupos de las fichas públicas 04_mutuas_y_tarifas/mutuas. Solo orientativo.
export const networks=[
 {id:'adeslas',name:'Adeslas',services:'mndgfypxrt',authorization:'fy'},
 {id:'dkv',name:'DKV',services:'mndgypxrt',aliases:['Línea Directa Salud','Vivaz','Aegon Salud','Famedic','Famedic Plus','Allianz Salud','IMQ','UMLF (Unión Médica La Fuencisla)','ERGO Seguros','Globality','Afemefa']},
 {id:'asisa',name:'ASISA',services:'mngypt',conditional:'p'},
 {id:'fiatc',name:'FIATC',services:'mdgfypxrt',aliases:['Medifiatc']},
 {id:'mgc',name:'MGC Mútua',aliases:['Mútua General de Catalunya','Mutua General de Cataluña'],services:'mndfgpt',authorization:'f'},
 {id:'mutuacat',name:'MutuaCat',services:'mdfgpyrt',aliases:['Mútua Manresana']},
 {id:'occident',name:'Occident',services:'mndfgprt',authorization:'fp',aliases:['Catalana Occidente','Plus Ultra','Seguros Bilbao','NorteHispana']},
 {id:'allianz',name:'Allianz Partners',services:'mn'}
];
export const services={
 m:'medicina-general',n:'enfermeria',d:'dermatologia',g:'ginecologia-obstetricia',f:'fisioterapia',y:'psicologia',p:'podologia',r:'diagnostico-por-imagen',t:'traumatologia',x:'aparato-digestivo'
};
export const alanUntil=Date.parse('2027-01-01T00:00:00+01:00');
export const alanActive=now=>now<alanUntil;
export const brands=networks.flatMap(n=>[n.name,...(n.aliases||[]),...(n.id==='dkv'?['Alan']:[])].map(name=>({name,id:n.id})));
