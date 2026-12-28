function darkMode(){
document.getElementById("leftCard").style.backgroundColor = "#0b3d2e";
document.getElementById("leftCard").style.color = "white";
document.getElementById("myText").style.color = "white";
document.getElementById("myPara").style.color = "white";
}

function lightMode(){
document.getElementById("leftCard").style.backgroundColor = "white";
document.getElementById("leftCard").style.color = "#111";
document.getElementById("myText").style.color = "#333";
document.getElementById("myPara").style.color = "#111";
}

function bigFont(){
let p = document.getElementById("myText");
let size = parseInt(window.getComputedStyle(p).fontSize);
p.style.fontSize = (size + 2) + "px";
}

function toggleImage(){
let img = document.getElementById("myImage");
if(img.style.display === "none"){ img.style.display = "block"; }
else { img.style.display = "none"; }
}

function resetAll(){
document.getElementById("leftCard").style.backgroundColor = "white";
document.getElementById("myText").style.color = "#333";
document.getElementById("myText").style.fontSize = "17px";
document.getElementById("myPara").style.color = "#111";
document.getElementById("myImage").style.display = "block";
}