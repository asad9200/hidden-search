// const search = document.querySelector('.search')
// const btn = document.querySelector('.btn')
// const input = document.querySelector('.input')

// btn.addEventListener('click', () => {
//     search.classList.toggle('active')
//     input.focus()
// })




const btn=document.querySelector('.btn');
const search=document.querySelector(".search");
const input=document.querySelector('.input');

btn.addEventListener('click', ()=>{
    search.classList.toggle('active');
    input.focus();

})

