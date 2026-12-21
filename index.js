
    function addTask(){
        
    let a=document.getElementById("Textinput").value;
    let add=document.getElementById("add");
    let output=document.getElementById("output");

     addButton.addEventListener("click", function() {
      const text = inputBox.value.trim();

       if (text !== "") {
        // Create a new list item and set its text safely
        const listItem = document.createElement("li");
        listItem.textContent = text;
