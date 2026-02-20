notes = [12, 8, 15, 10, 7]
let som=0 
for(let i=0;i< notes.length;i++){
  
   som+=notes[i] 
   moyenne=som/notes.length   
}
console.log("la moyenne des notes est:"+" "+moyenne)
let max=notes[0]
for(let i=1;i< notes.length;i++){
   if(notes[i]>max){
    max=notes[i]
   }
}
console.log("La meilleur note est"+" "+max)
let admis=0
for(let i=0;i< notes.length;i++){
    if(notes[i]>=10){
        admis+=1
    }
}
console.log("le nombre de notes ≥ 10 est"+" "+admis)