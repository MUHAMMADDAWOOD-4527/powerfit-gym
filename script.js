function validateForm(){
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  if(name === "" || email === ""){
    document.getElementById("error").innerText =
    "Please fill all required fields";
    return false;
  }
  alert("Message sent successfully!");
  return true;
}
