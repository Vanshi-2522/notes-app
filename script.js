let notes = JSON.parse(localStorage.getItem("notes")) || [];

displayNotes();

function addNote() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  if (title === "" || content === "") {
    alert("Please fill all fields");
    return;
  }

  const note = {
    id: Date.now(),
    title,
    content
  };

  notes.push(note);
  localStorage.setItem("notes", JSON.stringify(notes));

  document.getElementById("title").value = "";
  document.getElementById("content").value = "";

  displayNotes();
}

function displayNotes(filteredNotes = notes) {
  const container = document.getElementById("notes-container");
  container.innerHTML = "";

  filteredNotes.forEach(note => {
    const div = document.createElement("div");
    div.className = "note";

    div.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.content}</p>
      <button onclick="deleteNote(${note.id})">X</button>
    `;

    container.appendChild(div);
  });
}

function deleteNote(id) {
  notes = notes.filter(note => note.id !== id);
  localStorage.setItem("notes", JSON.stringify(notes));
  displayNotes();
}

function searchNotes() {
  const searchText = document.getElementById("search").value.toLowerCase();

  const filtered = notes.filter(note =>
    note.title.toLowerCase().includes(searchText) ||
    note.content.toLowerCase().includes(searchText)
  );

  displayNotes(filtered);
}
