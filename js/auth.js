$("#loginForm").submit(function(e){

e.preventDefault();

let rut=$("#rut").val();
let password=$("#password").val();

if(
rut==="18.765.432-1" &&
password==="Forks2026"
){
    localStorage.setItem(
    "ultimoUsuario",
    document.getElementById("rut").value
);
window.location.href="menu.html";
}
else{
$("#error").html(`
<div class="alert alert-danger mt-3">
Credenciales incorrectas
</div>
`);
}

});