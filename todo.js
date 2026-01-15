let btn = document.querySelector("button");

btn.addEventListener("click", () => {
    let inp = document.querySelector("input");
    let li = document.createElement("li");
    let delBtn = document.createElement("button");
    delBtn.innerText ="Delete";
    delBtn.classList.add("delete");

    li.innerText = inp.value;
    li.appendChild(delBtn);
    inp.value = "";

    let ul = document.querySelector("ul");
    ul.appendChild(li);
})

let ul = document.querySelector("ul");
ul.addEventListener("click", function(event){

if(event.target.nodeName == "BUTTON"){
    let parentEl = event.target.parentElement;
    parentEl.remove();
}
    
})
// let delBtns = document.querySelectorAll(".delete");

// for(delBtn of delBtns){
//     delBtn.addEventListener("click",function(){
//         let para = this.parentElement;
//         console.dir(para);
//         para.remove();
//     })
// }