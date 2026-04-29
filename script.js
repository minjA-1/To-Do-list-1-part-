"use strict";
//Dodavanje zadatka

const taskInput = document.getElementById("task-input");
const btnInput = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
//
const clearDoneBtn = document.getElementById("clear-done-btn");

btnInput.addEventListener("click", function () {
  const text = taskInput.value.trim();
  if (text === "") return;

  const li = document.createElement("li");
  li.innerHTML = `<span class="task-text">${text}</span>`;
  li.classList.add("task-item");
  li.addEventListener("click", function () {
    li.classList.toggle("is-done");
  });

  taskInput.value = "";
  taskList.appendChild(li);
});

clearDoneBtn.addEventListener("click", function () {
  const done = taskList.querySelectorAll(".is-done");
  done.forEach(function (li) {
    li.remove();
  });
});
