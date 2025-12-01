// // firstly select the buttons and the operator...
// let count = 0;
// const buttons = document.querySelectorAll('.btn');
// const counterIncrease = document.querySelector('.operator');
// buttons.forEach(function(parameter)
// {
//   parameter.addEventListener('click',function(e)
// {
//   const a = e.currentTarget.classList;
//   if(a.contains('Decrease'))
//   {
//     count--; 

//   }
//   else if(a.contains('Increase'))
//   {
//     count++;

//   }
//   else{
//     count=0;
//   }
//   if(count>0)
//   {
//     counterIncrease.style.color = "green";
//   }
//   if(count<0)
//   {
//     counterIncrease.style.color = 'red';
//   }
//   if(count===0)
//   {
//     counterIncrease.style.color = 'black';
//   }
//       counterIncrease.textContent = count;

// })
// })