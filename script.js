// const textareaEl = document.getElementById("textarea");

// textareaEl.addEventListener("keyup", () => {
//     const totalCounterEl = document.getElementById("total-counter");
//     const remainingCounterEl = document.getElementById("remaining-counter");
//       totalCounterEl.innerText = textareaEl.value.length;
//   remainingCounterEl.innerText =
//     textareaEl.getAttribute("maxLength") - textareaEl.value.length;


// });
const textareaEl=document.getElementById("textarea")
textareaEl.addEventListener('keyup',()=>{
    const totalcounter=document.getElementById('total-counter');
    const remaining=document.getElementById('remaining-counter')
    totalcounter.innerHTML=textareaEl.value.length;
    remaining.innerHTML=textareaEl.getAttribute("maxlength")-textareaEl.value.length

})




