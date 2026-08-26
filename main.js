// alert("Hello word")

// confirm("voulez-vous supprimer?")

// prompt("votre npm svp!")



// let nom = prompt("Votre nom SVP");

// let confirmer= confirm("Etez-Vous " + nom);

// if(confirmer == true){
//     alert("Bienvenue " + nom);
    
// }
// else{
//     alert("Desole")
// }

// const password = 'Dylan';
// const noms = 'Ardy'


// let psw = prompt("Entre votre mot de passe:")
// let nom = prompt("Votre nom SVP:")
// if (password === psw && noms === nom){
//     alert('welcome '+ nom);
// }
// else{
//     alert("Vous n'avez pas acces")
// }


// let note = prompt('Entre votre Note:')

// if(note >= 0 && note < 50){
//     alert('Mediocre')
// }
// else if(note >= 50 && note < 70){
//     alert("Reusii")
// }
// else if(note >= 70 && note <= 100){
//     alert('Excellent')
// }
// else{
//     alert('Entre un vrai Valeur')
// }


//avec case..

let jour =  prompt("Entre un nombre")
jour = parseInt(jour)
console.log(typeof jour);

switch(jour){

    case 1:
    alert('Lundi')
    break;

    case 1:
        alert('Mardi')
        break
    case 1:
        alert('mercredi')
        break
    case 1:
        alert('jeudi')
        break

    case 1:
        alert('vendredi')
        break;
    case 1:
        alert('samedi')
        break;
    case 1:
        alert('Dimanche')
        break;
    default:
        alert('Ce jour n\'existe pas')
}
