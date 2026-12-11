
//Footer button
const buttonMap = document.getElementById("map");
const buttonForm = document.getElementById('form');

//map
function mapF(){
    const form = document.getElementById('contact');
     const map = document.getElementById('map');
    form.style.display="none";
    map.style.display="block";
}
//form
function formF(){
    const form = document.getElementById('contact');
     const map = document.getElementById('map');
    form.style.display="block";
    map.style.display="none";
}