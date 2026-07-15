/* ===================================
   HABITFLOW DASHBOARD
=================================== */

// ---------- Greeting ----------

const greeting = document.querySelector(".topbar h1");

const hour = new Date().getHours();

if (hour < 12) {

    greeting.textContent = "☀️ Good Morning";

}
else if (hour < 18) {

    greeting.textContent = "🌤 Good Afternoon";

}
else {

    greeting.textContent = "🌙 Good Evening";

}


// ---------- Progress Animation ----------

const progressBar = document.querySelector(".progress-fill");

window.addEventListener("load", () => {

    progressBar.style.width = "0%";

    setTimeout(() => {

        progressBar.style.transition = "1.2s ease";

        progressBar.style.width = "82%";

    }, 200);

});


// ---------- Add Habit ----------

const addHabitBtn = document.getElementById("addHabitBtn");

const habitList = document.querySelector(".habit-list");

addHabitBtn.addEventListener("click", () => {

    const habit = prompt("Enter your new habit:");

    if (!habit) return;

    const div = document.createElement("div");

    div.className = "habit";

    div.innerHTML = `
        <input type="checkbox">
        ${habit}
    `;

    habitList.appendChild(div);

});


// ---------- Checkbox Effect ----------

habitList.addEventListener("change", (event) => {

    if(event.target.type === "checkbox"){

        const habit = event.target.parentElement;

        if(event.target.checked){

            habit.style.opacity = ".6";
            habit.style.textDecoration = "line-through";

        }else{

            habit.style.opacity = "1";
            habit.style.textDecoration = "none";

        }

    }

});