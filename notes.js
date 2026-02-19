const noteInput = document.getElementById("note-input");
const notesContainer = document.getElementById("notes-container");

// Load notes when page loads
document.addEventListener("DOMContentLoaded", loadNotes);

function addNote() {
    const noteText = noteInput.value.trim();

    if (noteText === "") {
        alert("Please write something!");
        return;
    }

    createNoteElement(noteText);
    saveNote(noteText);

    noteInput.value = "";
}

function createNoteElement(text) {
    const noteDiv = document.createElement("div");
    noteDiv.classList.add("note");

    const p = document.createElement("p");
    p.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = function () {
        noteDiv.remove();
        deleteNote(text);
    };

    noteDiv.appendChild(p);
    noteDiv.appendChild(deleteBtn);

    notesContainer.appendChild(noteDiv);
}

function saveNote(text) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push(text);
    localStorage.setItem("notes", JSON.stringify(notes));
}

function loadNotes() {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.forEach(note => createNoteElement(note));
}

function deleteNote(text) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes = notes.filter(note => note !== text);
    localStorage.setItem("notes", JSON.stringify(notes));
}
