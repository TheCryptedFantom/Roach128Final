// app.js runs in the browser.
//
// The browser can't talk to the database directly. Instead, it uses fetch()
// to send a message to one of our Netlify Functions (in netlify/functions/),
// and the function talks to the database.
//
// "async" and "await" are needed whenever we talk to the server.
// "await" just means: wait for the server to answer before moving on.

// Stores all characters retrieved from the database
let allCharacters = [];

// READ: get all the items from the server and show them on the page
// READ: get all the items from the server and show them on the page
async function loadItems() {
  const response = await fetch("/api/get-items");
  const items = await response.json();

  allCharacters = items;
  displayCharacters(allCharacters);
}


// Display characters and filter them when needed
function displayCharacters(characters) {
  const list = document.getElementById("character-list");
  list.innerHTML = "";

  for (const item of characters) {
    list.innerHTML += `
      <div class="character-card">
        <h3>${item.title}</h3>
        <p>Elemental Power: ${item.elementalpower}</p>
        <div class="card-actions">
          <button class="edit-button" onclick="editItem(${item.id})">Edit</button>
          <button class="delete-button" onclick="deleteItem(${item.id})">Delete</button>
        </div>
      </div>
    `;
  }
}


// CREATE: add a new item using the text in the input box
async function addItem() {
  const input = document.getElementById("character-name");
  const elementalInput = document.getElementById("elemental-power");

  const title = input.value;
  const elementalPower = elementalInput.value;

  if (title === "" || elementalPower === "") {
    alert("Please fill in both fields!");
    return;
  }

  await fetch("/api/add-item", {
    method: "POST",
    body: JSON.stringify({ title: title, elementalpower: elementalPower }),
  });

  input.value = "";
  elementalInput.value = "";
  loadItems();
}


// UPDATE: ask for a new title, then save it
async function editItem(id) {
  const newTitle = prompt("Enter the new character name:");
  const newElementalPower = prompt("Enter the new elemental power:");

  if (newTitle === null || newTitle === "" || newElementalPower === null || newElementalPower === "") {
    return;
  }

  await fetch("/api/update-item", {
    method: "POST",
    body: JSON.stringify({ id: id, title: newTitle, elementalpower: newElementalPower }),
  });

  loadItems();
}


// DELETE: remove an item
async function deleteItem(id) {
  if (!confirm("Are you sure you want to delete this?")) {
    return;
  }

  await fetch("/api/delete-item", {
    method: "POST",
    body: JSON.stringify({ id: id }),
  });

  loadItems();
}


// Show the items as soon as the page opens
loadItems();

// SEARCH: filter characters by name or elemental power
document.getElementById("character-search").addEventListener("input", function() {
  const searchText = this.value.toLowerCase();

  const filteredCharacters = allCharacters.filter(function(item) {
    return (
      item.title.toLowerCase().includes(searchText) ||
      item.elementalpower.toLowerCase().includes(searchText)
    );
  });

  displayCharacters(filteredCharacters);
});

// FEEDBACK: validate the feedback form
document.getElementById("feedback-form").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("feedback-name").value.trim();
  const email = document.getElementById("feedback-email").value.trim();
  const message = document.getElementById("feedback-message").value.trim();

  const status = document.getElementById("feedback-status");

  if (name === "" || email === "" || message === "") {
    status.textContent = "Please fill in all fields.";
    return;
  }

  status.textContent = "Thank you for your feedback, " + name + "!";

  this.reset();
});

document.getElementById("character-form").addEventListener("submit", function(event) {
  event.preventDefault();
  addItem();
});