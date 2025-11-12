const url = "http://localhost:3000";

// ilk herfin bpyuk digerlerinin kicik olmasi
const capitalize = (word) =>
  word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();

// get users
const getAllUsers = () => {
  axios
    .get(url + "/users")
    .then((res) => showAllUsers(res.data))
    .catch((err) => alert(err.message));
};

// shwo users
const showAllUsers = (users) => {
  const usercontainer = document.getElementById("usercontainer");
  let result = "";

  users.forEach(({ name, surname, age, image, about, id, likes, dislikes }) => {
    result += `
      <div class="user">
        <h2>${capitalize(name)} ${capitalize(surname)}</h2>
        <h3>Age: ${age}</h3>
        <img class="image" src="${image}" alt="img" />
        <h4 class="text">${about}</h4>
        <div class="btnandmore">
          <div class="ld">
            <button class="like-btn" data-id="${id}">
              <i class="fa fa-thumbs-up"></i> Like ${likes}
            </button>
            <button class="dislike-btn" data-id="${id}">
              <i class="fa fa-thumbs-down"></i> Dislike ${dislikes}
            </button>
             <button class="view-more-btn">View more</button>
          </div>
          <button class="delete-btn" data-id="${id}">Delete</button>
        </div>
      </div>
    `;
  });

  usercontainer.innerHTML = result;
};

// silme
document.addEventListener("click", (e) => {
  if (e.target.closest(".delete-btn")) {
    const userId = e.target.closest(".delete-btn").dataset.id;

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(url + "/users/" + userId)
          .then(() => {
            getAllUsers();
            Swal.fire("Deleted!", "User has been deleted.", "success");
          })
          .catch(() => {
            Swal.fire("Error!", "Something went wrong.", "error");
          });
      }
    });
  }
});

// like dislike
document.addEventListener("click", (e) => {
  // like
  if (e.target.closest(".like-btn")) {
    const btn = e.target.closest(".like-btn");
    const userId = btn.dataset.id;
    const icon = btn.querySelector("i");

    axios.get(url + "/users/" + userId).then((res) => {
      const user = res.data;
      axios
        .patch(url + "/users/" + userId, { likes: +user.likes + 1 })
        .then(() => {
          icon.style.color = "blue";
          getAllUsers();
        });
    });
  }

  // dislike
  if (e.target.closest(".dislike-btn")) {
    const btn = e.target.closest(".dislike-btn");
    const userId = btn.dataset.id;
    const icon = btn.querySelector("i");

    axios.get(url + "/users/" + userId).then((res) => {
      const user = res.data;
      axios
        .patch(url + "/users/" + userId, { dislikes: +user.dislikes + 1 })
        .then(() => {
          icon.style.color = "red";
          getAllUsers();
        });
    });
  }
});

// form hissesnini show hideso
const addNewUser = document.getElementById("addingcontainer");
const addbtn = document.getElementById("addbtn");
let formShow = false;
const setShowForm = (status) => {
  addNewUser.style.display = status ? "flex" : "none";
};

addbtn.addEventListener("click", () => {
  formShow = !formShow;
  setShowForm(formShow);
});
setShowForm(formShow);

// form submit
addNewUser.addEventListener("submit", (e) => {
  e.preventDefault();

  const nameInp = document.getElementById("name-input").value;
  const surnameInp = document.getElementById("surname-input").value;
  const ageInp = +document.getElementById("age-input").value;
  const imgInp = document.getElementById("img-input").value;
  const aboutInp = document.getElementById("about-input").value;

  const newUser = {
    name: nameInp,
    surname: surnameInp,
    age: ageInp,
    image: imgInp,
    about: aboutInp,
    likes: 0,
    dislikes: 0,
  };

  axios
    .post(url + "/users", newUser)
    .then(() => {
      getAllUsers();
      Swal.fire("Added!", "New user has been added.", "success");
    })
    .catch((err) => alert(err.message));

  addNewUser.reset();
  formShow = false;
  setShowForm(formShow);
});

getAllUsers();
