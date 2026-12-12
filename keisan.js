const btn = document.getElementById("b");
const builddiv1 = document.getElementById("bd1");
const builddiv2 = document.getElementById("builddiv2");
const num = document.getElementById("num");

function yakusuu1(num){
    for (let i = 1; i < num; i++) {
        if(num % i == 0){
            console.log("a");
            let itmtrue = document.createElement("span");
            itmtrue.setAttribute("class","blue");
            if(i == 1){
                itmtrue.textContent = `${i}`;
            }
            else{
                itmtrue.textContent = ` ${i}`;
            }
            builddiv1.appendChild(itmtrue);
        }
        else{
            let itmfalse = document.createElement("span");
            if(i == 1){
                itmtrue.textContent = `${i}`;
            }
            else{
                itmfalse.textContent = ` ${i}`;
            }
            builddiv1.appendChild(itmfalse);
        }
    }
    let itmtrue = document.createElement("span");
    itmtrue.setAttribute("class","blue");
    itmtrue.textContent = ` ${num}`;
    builddiv1.appendChild(itmtrue);
};
function yakusuu2(num){
    for (let i = 1; i < num; i++) {
        if(num % i == 0){
            console.log("a");
            let itmtrue = document.createElement("span");
            itmtrue.setAttribute("class","blue");
            if(i == 1){
                itmtrue.textContent = `${i}`;
            }
            else{
                itmtrue.textContent = ` ${i}`;
            }
            builddiv2.appendChild(itmtrue);
        }
    }
    let itmtrue = document.createElement("span");
    itmtrue.setAttribute("class","blue");
    itmtrue.textContent = ` ${num}`;
    builddiv2.appendChild(itmtrue);
};

function run(){
    builddiv1.innerHTML = "";
    builddiv2.innerHTML = "";
    yakusuu1(num.value)
    yakusuu2(num.value)
}

btn.addEventListener("click",run);