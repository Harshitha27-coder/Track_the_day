
    const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");

    addBtn.addEventListener("click", function () {
      const taskText = taskInput.value.trim();
      if (taskText === "") return; // Prevent empty tasks

      // 1. Create a new <li> element to display the task
      const li = document.createElement("li");
      li.textContent = taskText;

      // 2. Toggle the 'completed' class when clicked
      li.addEventListener("click", function () {
        li.classList.toggle("completed");
      });

      // 3. Add the task to the list and clear the input
      taskList.appendChild(li);
      taskInput.value = "";
    });
