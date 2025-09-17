 let dato1 = [
  ['un' , ' per ' , ' incatenarli.'],
  ['Anello' , ' trovarli '],
  ['ghermirli' , ' e ' ],
  [' gondon ' , ' marck'],
]; 

let dato2 = [
  [['domarli,']],
  ['tu,', 'sciocchi'],
  ['tu,' , 'sciocchi'],
  ['tu,', 'sciocchi',['padron' , 'sauron']],
  ['nel', ['fuggite' , ' gandalf']],
  [['domarli,' , 'passare'], 'buio'],
];

// "un Anello per domarli, un Anello per trovarli, un Anello per ghermirli e un Anello per incatenarli."
console.log(
  dato1[0][0] + " " + dato1[1][0] + dato1[0][1] + dato2[0][0][0] + " " +
  dato1[0][0] + " " + dato1[1][0] + dato1[0][1] + dato1[1][1] + " " +
  dato1[0][0] + " " + dato1[1][0] + dato1[0][1] + dato1[2][0] + dato1[2][1] +
  dato1[0][0] + " " + dato1[1][0] + dato1[0][1] + dato1[0][2]
);
