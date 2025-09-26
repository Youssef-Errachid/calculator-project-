const prompt =  require("prompt-sync")();

function menu(){

    console.log("|======================(menu)======================|");
    console.log("(1): Addition(+)");
    console.log("(2): Soustraction(-)");
    console.log("(3): Multiplication(*)");
    console.log("(4): Division(/)");
    console.log("(5): Puissance");
    console.log("(6): Racine carrée");
    console.log("(7): Factorielle");
    console.log("|==================================================|");
}

function get_operateur_type(){
let o_type = 1;
    do{
       menu();
       o_type = +prompt("entre le type d'un opérateur (1 --> 7)?");
    }while(o_type < 1 || o_type > 7);

    return o_type;
}

function get_number(message){
    let num;
    do{
        num = +prompt(message);
    } while(isNaN(num) || num === null || num === "");
    
    return num;
}

function addition(num1, num2){
return num1 + num2;
}

function soustraction(num1, num2){
return num1 - num2;
}

function multiplication(num1, num2){
return num1 * num2;

}

function Division(num1, num2){
    if (num1 == 0 || num2 == 0){
        console.log("invalid operation!");
    }
    else{
return num1 / num2;

    }

}

function puissance(num1, num2){
return num1.math.power(num2);
}

function racine_carree(num){
return num.math.power(0.5);
}

function factorielle(num){
let facto = 1;
for(let i = 1; i <= num; i++){
    facto = facto *i;
}
return facto;
}

function calculator(type, num1,num2){

switch(true){
    case type == 1:
       return addition(num1,num2);
        break;
           case  type == 2:
        return soustraction(num1,num2);
        break;
           case  type == 3:
     return   multiplication(num1,num2);
        break;
           case  type == 4:
      return  Division(num1,num2);
        break;
           case  type == 5:
    return    puissance(num1,num2);
        break;
           case  type == 6:
    return   racine_carree(num1);
        break;
           case  type == 7:
    return    factorielle(num1);
        break;
 
}
}

function main(){
    let again = 'Y';
    let result = 0;
    let array = [];

do{
    let type_of_operator = get_operateur_type();
    let num1 = 1;
    let num2 = 1;

    if (type_of_operator >= 6){
            num1 = get_number("enter the number? ");
    }
    else{
     num1 = get_number("enter the first number? ");
     num2 = get_number("enter the second number? ");
    }

   result = calculator(type_of_operator ,num1, num2);
   console.log(result);
   array.push({
    num1, num2,result
   });
   again = prompt("do you want to try again? N/Y");
}while(again == 'y' || again == 'Y');

console.log(array);

}

main();


