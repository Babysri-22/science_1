function validateForm(){
const name=document.getElementById("name").value;
const username=document.getElementById("username").value;
const email=document.getElementById("email").value;
const password=document.getElementById("password").value;
const confirm=document.getElementById("confirmpassword").value;
if(name===""||username===""||email===""||password===""||confirm===""){
alert("all fields are mandatory");
return false;
}
else if(!email.includes("@")||!email.includes(".")){
alert("invalid email");
return false;
}
else{
alert("registration successfull");
return true;
}
}
