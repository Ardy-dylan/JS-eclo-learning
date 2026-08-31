alert("Hello word")

confirm("voulez-vous supprimer?")

prompt("votre npm svp!")



let nom = prompt("Votre nom SVP");

let confirmer= confirm("Etez-Vous " + nom);

if(confirmer == true){
    alert("Bienvenue " + nom);
    
}
else{
    alert("Desole")
}

const password = 'Dylan';
const noms = 'Ardy'


let psw = prompt("Entre votre mot de passe:")
let nom = prompt("Votre nom SVP:")
if (password === psw && noms === nom){
    alert('welcome '+ nom);
}
else{
    alert("Vous n'avez pas acces")
}


let note = prompt('Entre votre Note:')

if(note >= 0 && note < 50){
    alert('Mediocre')
}
else if(note >= 50 && note < 70){
    alert("Reusii")
}
else if(note >= 70 && note <= 100){
    alert('Excellent')
}
else{
    alert('Entre un vrai Valeur')
}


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



let state  = true;
let connect;

if (state === true){
    connect = "Yes";

}
else{
    connect = "No";
}

let state  = true;
let connect = state ? "Yes" : "No"

alert(connect);

let nombre = 0;
while(nombre <= 10){
    console.log(nombre);
    nombre++;
}

let nombre = 11;

do{
    console.log(nombre);
    nombre++;
} while(nombre <= 10 )


const password = "Dylan123"

 let psw = prompt("Entre vos mot de passe")
while( psw === password){
    alert("Bienvenue Ravi de vous avoir!!")
}


const password = "Dylan123";
let psw = prompt("Entrez votre mot de passe");
let n = 3;
//si on veux utilise psw dans paranthese cad que il est true il contient d'element ou bien il n'est pas null  
while (psw) {
  if (psw === password) {
    alert("Bienvenue Ravi de vous avoir!!");
    break;

  }else{
    if(n == 1){
        alert('vous avez le nombre de tentatives. reessayer plus tard.')
        break;
    }else{
        n--
        psw = prompt('Votre mdp est incorect, il vous reste : '+n+' tentantives')
    }
  }
}

function hello(){
    alert("Hello World")
}

hello()

function calcul(){
    let n1 = 3;
    let n2 = 5;
     
    let somme = n1 + n2 ;

    return somme;
    
}

// let Result = calcul();

// alert (Result)

alert(calcul())
