const words=["Sri Varsha","Web Developer","Open Source Contributor","Tech Creator"];
let i=0,j=0,current="",isDeleting=false;

function type(){
current=words[i];

document.getElementById("typing").textContent=
isDeleting
?current.substring(0,j--)
:current.substring(0,j++);

if(!isDeleting && j===current.length+1){
isDeleting=true;
setTimeout(type,1000);
return;
}

if(isDeleting && j===0){
isDeleting=false;
i=(i+1)%words.length;
}

setTimeout(type,isDeleting?50:120);
}
type();

document.getElementById("themeToggle").onclick=()=>{
document.body.classList.toggle("light");
};

function scrollToSection(id){
document.getElementById(id).scrollIntoView();
}