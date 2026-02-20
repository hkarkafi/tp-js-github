function infosEtudiant(nom, note){
    if(note>=10){
        return nom+" "+"Admis"
    }else{
        return nom+" "+"Ajourné"
    }
}
console.log(infosEtudiant("Hiba", 14));