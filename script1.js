count = 0;
const first = document.querySelector('.operator');
const second = document.querySelectorAll('.btn');
// now use for each for buttons...
second.forEach(function(m)
{
  m.addEventListener('click',function(o)
{
  const classes = o.currentTarget.classList;
  if(classes.contains('Decrease'))
  {
    count--;
  }
  else if(classes.contains('Increase'))
  {
    count++;
  }
  else{
    count = 0;
  }
  if(count>0)
  {
    first.style.color = 'green';
  }
  if(count<0)
  {
    first.style.color = 'red';
  }
  if(count===0)
  {
    first.style.color = 'black';
  }
  first.textContent = count;

})
})