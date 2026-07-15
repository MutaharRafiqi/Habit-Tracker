const addHabitBtn = document.getElementById("addHabitBtn");

const modal = document.getElementById("habitModal");

const cancelHabit = document.getElementById("cancelHabit");

const saveHabit = document.getElementById("saveHabit");

const habitList = document.querySelector(".habit-list");

const habitName = document.getElementById("habitName");

const habitIcon = document.getElementById("habitIcon");

addHabitBtn.onclick = () => {

    modal.classList.remove("hidden");

}

cancelHabit.onclick = () => {

    modal.classList.add("hidden");

}

saveHabit.onclick = () => {

    if(habitName.value.trim()==="") return;

    const card=document.createElement("div");

    card.className="habit-card";

    card.innerHTML=`

        <label>

            <input type="checkbox">

            ${habitIcon.value.split(" ")[0]} ${habitName.value}

        </label>

    `;

    habitList.appendChild(card);

    habitName.value="";

    modal.classList.add("hidden");

}
/* ==========================================
   MODAL
========================================== */

.hidden {
    display: none;
}

.modal {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.65);

    display: flex;
    justify-content: center;
    align-items: center;

    z-index: 999;
}

.modal-content {
    width: 420px;
    max-width: 90%;

    background: rgba(30, 41, 59, 0.95);
    backdrop-filter: blur(18px);

    border: 1px solid var(--border);
    border-radius: 20px;

    padding: 30px;

    display: flex;
    flex-direction: column;
    gap: 20px;

    box-shadow: 0 20px 50px rgba(0,0,0,.45);
}

.modal-content h2 {
    color: white;
    text-align: center;
}

.modal-content input,
.modal-content select {
    width: 100%;

    padding: 14px;

    border: none;
    border-radius: 12px;

    font-size: 16px;

    background: rgba(255,255,255,.08);

    color: white;
}

.modal-content input::placeholder {
    color: var(--muted);
}

.modal-content select option {
    color: black;
}

.modal-buttons {
    display: flex;
    justify-content: flex-end;
    gap: 15px;
}

.habit-card {
    background: rgba(255,255,255,.06);
    border: 1px solid var(--border);

    border-radius: 15px;

    padding: 18px;

    margin-bottom: 15px;

    transition: .3s;
}

.habit-card:hover {
    transform: translateY(-3px);
    background: rgba(255,255,255,.1);
}

.habit-card label {
    display: flex;
    align-items: center;
    gap: 12px;

    cursor: pointer;

    font-size: 17px;
}