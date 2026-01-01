function clearScreen() {
    document.getElementById("result").value = ""; 
}

function display(value){
    document.getElementById("result").value += value;
}

function giveAns(){
    document.getElementById("result").value = eval(document.getElementById("result").value)
}

function del(){
    document.form.answer.value = document.form.answer.value.substr(0,form.answer.value.length-1) 
}