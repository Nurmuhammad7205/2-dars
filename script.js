async function getData(params) {
  let response = await fetch(
    "https://6854f2416a6ef0ed66309ab8.mockapi.io/students"
  );
  let data = await response.json();

  cards.innerHTML = "";
  for (const student of data) {
    newCard(student);
  }
}

getData();

let cards = document.getElementById("cards");

function newCard(student) {
  let card = document.createElement("div");
  let img = document.createElement("img");
  let name = document.createElement("h3");
  let number = document.createElement("p");
  let edit = document.createElement("button");
  let deleteBtn = document.createElement("button");

  card.classList.add("card");

  edit.innerHTML = "Edit";
  deleteBtn.innerHTML = "Delete";

  card.appendChild(img);
  card.appendChild(name);
  card.appendChild(number);
  card.appendChild(edit);
  card.appendChild(deleteBtn);

  name.innerHTML = student.name;
  img.src = student.avatar;
  number.innerHTML = student.number;

  cards.appendChild(card);

  // edit.//
  // Delete data
  deleteBtn.addEventListener("click", async () => {
    let response = await fetch(
      `https://6854f2416a6ef0ed66309ab8.mockapi.io/students/${student.id}`,
      {
        method: "DELETE",
      }
    );

    if (response.ok) {
      getData();
    } else {
      alert("nimadir xato");
    }
  });

  // Edit data
  edit.addEventListener("click", async () => {
    let response = await fetch(
      `https://6854f2416a6ef0ed66309ab8.mockapi.io/students/${student.id}`,
      {
        method: "PUT",
        body: JSON.stringify({
          ...student,
          name: prompt("yangi ism kiriting"),
        }),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    if(response.ok){
      getData()
    }else{
      alert('nimadir xato')
    }

  });
}

/// POST DATA

let name = document.getElementById("name");
let img = document.getElementById("img");
let number = document.getElementById("number");
let btn = document.getElementById("btn");

btn.addEventListener("click", async () => {
  if (name.value && img.value && number.value) {
    let response = await fetch(
      "https://6854f2416a6ef0ed66309ab8.mockapi.io/students",
      {
        method: "POST",
        body: JSON.stringify({
          name: name.value,
          avatar: img.value,
          number: number.value,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (response.ok) {
      getData();
      name.value = "";
      img.value = "";
      number.value = "";
    }
  } else {
    alert("xato");
  }
});

//