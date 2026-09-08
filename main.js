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


// //avec case..

// let jour =  prompt("Entre un nombre")
// jour = parseInt(jour)
// console.log(typeof jour);

// switch(jour){

//     case 1:
//     alert('Lundi')
//     break;

//     case 1:
//         alert('Mardi')
//         break
//     case 1:
//         alert('mercredi')
//         break
//     case 1:
//         alert('jeudi')
//         break

//     case 1:
//         alert('vendredi')
//         break;
//     case 1:
//         alert('samedi')
//         break;
//     case 1:
//         alert('Dimanche')
//         break;
//     default:
//         alert('Ce jour n\'existe pas')
// }



// let state  = true;
// let connect;

// if (state === true){
//     connect = "Yes";

// }
// else{
//     connect = "No";
// }

// let state  = true;
// let connect = state ? "Yes" : "No"

// alert(connect);

// let nombre = 0;
// while(nombre <= 10){
//     console.log(nombre);
//     nombre++;
// }

// let nombre = 11;

// do{
//     console.log(nombre);
//     nombre++;
// } while(nombre <= 10 )


// const password = "Dylan123"

//  let psw = prompt("Entre vos mot de passe")
// while( psw === password){
//     alert("Bienvenue Ravi de vous avoir!!")
// }


// const password = "Dylan123";
// let psw = prompt("Entrez votre mot de passe");
// let n = 3;
// //si on veux utilise psw dans paranthese cad que il est true il contient d'element ou bien il n'est pas null  
// while (psw) {
//   if (psw === password) {
//     alert("Bienvenue Ravi de vous avoir!!");
//     break;

//   }else{
//     if(n == 1){
//         alert('vous avez le nombre de tentatives. reessayer plus tard.')
//         break;
//     }else{
//         n--
//         psw = prompt('Votre mdp est incorect, il vous reste : '+n+' tentantives')
//     }
//   }
// }

// function hello(){
//     alert("Hello World")
// }

// hello()

// function calcul(){
//     let n1 = 3;
//     let n2 = 5;
     
//     let somme = n1 + n2 ;

//     return somme;
    
// }

// // let Result = calcul();

// // alert (Result)

// alert(calcul())


// function calcul(n1){
//     let n2 = 5;
     
//     let somme = n1 + n2 ;

//     console.log(somme);

// }
// calcul(20);

// function calcul(n1 = 0, n2 = 0){
     
//     let somme = n1 + n2 ;

//     console.log(somme);

// }
// calcul(20 , 10);

// function calcul(n1 = 0 , n2 = 0 , operation ){

//     let somme = n1 + n2 ;
//     let sous = n1 - n2 ;
//     let div = n1 / n2 ;
//     let mul = n1 * n2 ;
//     let mod = n1 % n2 ;

//     if ( operation === '+'){
//         // console.log( "2+3 =", somme);
//         console.log(n1 + " + " + n2 + " =", somme);

//     } 

//     else if ( operation === '-'){
//         console.log(n1 + " - " + n2 + " =", sous);

//     }
//     else if ( operation === '/'){
//         console.log(n1 + " / " + n2 + " =", div);

//     }
//     else if ( operation === '*'){
//         console.log(n1 + " * " + n2 + " =", mul);

//     }
//     else if ( operation === '%'){
//         console.log(n1 + " % " + n2 + " =", mod);

//     }


// }
// calcul(2 , 3 , '+');
// calcul(2 , 3 , '-');
// calcul(2 , 3 , '/');
// calcul(2 , 3 , '*');
// calcul(2 , 3 , '%');



// function calcul (n1 , n2, signe){
//     let result
//     switch (signe){
//         case '+':
//             result = n1 + n2;
//             break;
//         case '-':
//             result = n1 - n2;
//             break;
//         case '/':
//             result = n1 / n2;;
//             break;
//         case '*':
//             result = n1 * n2;
//             break;
//         case '%':
//             result = n1 % n2;
//             break;
//     }
//     console.log( " => "+n1 + " "+signe+" "+n2+" = "+ result);
    
// }

// calcul(2 , 3 , '+');
// calcul(2 , 3 , '-');




// ( function (){
//     alert('Hello Function')
//     console.log('Hello world');
    
// })()


// // let etudiants = new Array('Alan','Ken','kon','Kan');
// let etudiants = ['Alan','Ken','Kon','kan']
// console.log(etudiants.length);
// console.log(etudiants[1]);
// //other method

// console.log(etudiants.toString());
// // alors avec pop on supprime le dernier element du tableau puis on retourne cette element 
// console.log(etudiants.pop(""));
// // avec join et ?? en paranthese on essaie de separe avec / 
// console.log(etudiants.join("/"));
// // ajouter un element a la fin du tableau 
// console.log(etudiants.push('kun'));

// //supprime le premier element du tableau et retourne 
// console.log(etudiants.shift(""));
// // unshift ajouter un  element au 1
// console.log(etudiants.unshift("kiki"));

// console.log(etudiants.length);
// // la bas a la place de 0 si on essaie de modifie puis ecrire 1 donc l'element wui suit king donc la position suivante qui est kon va etre supprime 
// etudiants.splice(2, 0, 'KING')

// // console.log(etudiants );

// for( let i = 0 ; i < etudiants.length ; i++){
//     console.log(etudiants[i]);
    
// }

// let etudiant = new Object();
// etudiant.nom = "clov"
// etudiant.age = 12
// etudiant.matricule =  'UB-0102'

// let etudiant = {
//     "nom" : "clov",
//     "age" : 20,
//     "matricule" : "UB-0102"
// } 


// console.log(etudiant);


// let etudiant = {
//     "nom" : "jean",
    // "age" :{
    //     "age1": 10,
    //     "age2": 11
    // },
//     "matricule" : "UB-0001",
//     "hello" : function (){
//         alert('Hello ' + this.nom + ' have : ' + this.age + ' Years Old')
//     }
// }

// etudiant.hello()
// // console.log(etudiant.age.age1);


// DOM

// window : objet global ..

// let titre1 = document.getElementById('init');
// console.log(titre1);

// let lien = document.getElementById('lien1');
// lien.setAttribute('href', 'https://www.yaga.bi')
// lien.href = "https://www.yaga.bi"
// console.log(lien.getAttribute('href'));

// lien.className = "link"
// si on veut ajouter sans toute fois supprimer ce qu'on avait avant il faut juste utilise la propriete ClassList puis .add
// lien.classList.add("link-btn")
// lien.classList.remove ("link-btn")
// lien.classList.replace('link-btn' , 'link1')



// console.log(lien.classList);






// let titre = document.getElementById('t1');
// // titre.innerHTML = "Hello World!!"
// titre.innerHTML += "Hello World!!"

// console.log(titre.innerHTML);


// let titre = document.getElementById('t1');
// let body = titre.parentNode

// let newLink = document.createElement('a')

// newLink.href = "https://www.skynet-burundi.bi"
// newLink.title = "Lien  pour le site skynet-burundi"
// newLink.id = "link1"
// newLink.className = "link link-btn"
// newLink.textContent = "Skynet Burundi"
//methode pour ajouter un element a un enfant 
// body.appendChild(newLink)

// let btn = document.getElementById('btnclick');

// body.removeChild(btn);

// body.replaceChild(newLink, btn)


// btn.onclick = function(){
//     alert('Hello world!')
//     return false
// }
// avec addEventListener on utilise des evenement pas coe sur onclick on utilise non du classe alors on utilse une evenement une fonction puis lereturn false
// btn.addEventListener ('dblclick', function(){
//     alert("Hello Eclotalents");
// }, false);

// btn.addEventListener ('dblclick', function(){
//     alert("Hello Eclotalentsss");
// }, false);

// let modal = document.getElementById('modal');
// let btnclick = document.getElementById('btnclick')
// let btnClose = document.getElementById('btnClose')


// btnclick.addEventListener('click',modalState, false)
// btnClose.addEventListener('click',modalState, false)

// function modalState(){
//     if(modal.classList.contains('hidden')){
//         modal.classList.replace('hidden', 'show')
//     }
//     else{
//         modal.classList.replace('show', 'hidden')
//     }
// };



let modal1 = document.getElementById('modal');
let btnclick = document.getElementById('btnclick')
let btnClose = document.getElementById('btnClose')


btnclick.addEventListener('click',()=>{
    modalState(modal)
}, false)

btnClose.addEventListener('click',()=>modalState(modal1), false)

// function modalState(modal1){
//     if(modal.classList.contains('hidden')){
//         modal.classList.replace('hidden', 'show')
//     }
//     else{
//         modal.classList.replace('show', 'hidden')
//     }
// };


// aussi on peut utilise les valeurs de css dans js au lieu de 

function modalState(modal){
    if(modal.style.display === "none"){
        modal.style.display = "block"
    }
    else{
        modal.style.display = "none"
    }
}