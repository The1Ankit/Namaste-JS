const c= 11; // shadowing:- when we declare a variable with the same name in the inner scope, 
// it shadows the outer variable.
{
var a = 1;
   let b = 10; 
   const c = 100;
   console.log(a);
   console.log(b);
   console.log(c);
}
console.log(a);