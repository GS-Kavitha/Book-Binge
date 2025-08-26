var popupoverlay=document.querySelector(".popup-overlay")
var popupbox=document.querySelector(".popup-box");
var addpopbtn=document.getElementById("addpopup");

var addpara=document.getElementById("add-book");
var cancelpara=document.getElementById("cancel-book");

addpopbtn.addEventListener("click",function(){
    popupoverlay.style.display="block";
    popupbox.style.display="block";
})

cancelpara.addEventListener("click",function(event){
    event.preventDefault();
    popupoverlay.style.display="none";
    popupbox.style.display="none";
})
var booktitle=document.getElementById("book-title-input");
var author=document.getElementById("book-author-input");
var description=document.getElementById("paragraph");
var contain=document.querySelector(".container");


addpara.addEventListener("click",function(event){
    event.preventDefault();
    var div=document.createElement("div");
    div.setAttribute("class","book-container");
    div.innerHTML=`<h2>${booktitle.value}</h2>
        <h5>${author.value}</h5>
        <p>${description.value}</p>
        <button onclick="delbook(event)">Delete</button>`
    contain.append(div)
     popupoverlay.style.display="none";
    popupbox.style.display="none";
})

function delbook(event)
{
    event.target.parentElement.remove();
}
