function display(value) {
    document.getElementById("result").value += value;
}
function calculate(){
    try{
        document.getElementById("result").value = eval(document.getElementById("result").value);
    }
    catch(err){
        document.getElementById("result").value = "Error";
    }
}
function del(){
    document.getElementById("result").value = document.getElementById("result").value.slice(0, -1);
}
function clr(){
    document.getElementById("result").value = "";
}