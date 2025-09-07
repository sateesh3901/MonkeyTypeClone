let div_ele = document.getElementById("div")
let input_ele = document.getElementById("input")
let res = div_ele.textContent
res = res.split("").map(each_ch=>`<span>${each_ch}</span>`).join("")
div_ele.innerHTML = res
let all_ch_elements = document.querySelectorAll("span")
document.body.addEventListener("keyup",function(e){
    console.log(e.key)

    if(e.key == "Backspace"){
        input_ele.value = input_ele.value.substring(0,input_ele.value.length-1)
    }else if(e.key == "CapsLock" || e.key == "Tab" || e.key == "Shift" || e.key == "Control"){
        
    }
    else{
        input_ele.value = input_ele.value + e.key
    }
    for(let i = 0; i < input_ele.value.length; i++){
        if(input_ele.value[i] == all_ch_elements[i].textContent){
            all_ch_elements[i].style.color = "white"
        }else{
            all_ch_elements[i].style.color = "#d1172d"
        }
    }
    for(let i = input_ele.value.length; i < all_ch_elements.length; i++){
        all_ch_elements[i].style.color="black"
    }
})