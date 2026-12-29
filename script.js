// ========== 1. HELPER FUNCTIONS ==========

// Checks if an email looks correct, for example: name@gmail.com
function isValidEmail(email) {
  // text or numbers + @ + domain name + . + at least 2 letters
  const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
  return pattern.test(email) && !email.includes("..");
}

// Checks if a phone number has 7 to 15 digits. Spaces, - , + and () are allowed.
function isValidPhone(phone) {
  const onlyDigits = phone.replace(/\D/g, ""); // remove everything except numbers
  const allowedCharacters = /^[0-9+\-() ]+$/;
  return allowedCharacters.test(phone) && onlyDigits.length >= 7 && onlyDigits.length <= 15;
}

// Returns today's date like 2025-01-31 (same format as the date input)
function getToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return now.getFullYear() + "-" + month + "-" + day;
}


// ========== 2. BOOKING FORM ==========

const bookingForm = document.getElementById("bookingForm");
const bookingSuccess = document.getElementById("bookingSuccess");
const fieldNames = ["name", "email", "phone", "date", "pet", "service"];

// The user cannot pick a past date in the calendar
document.getElementById("date").min = getToday();

// Returns an error message for one field. Empty text "" means no error.
function getError(fieldName) {
  const value = document.getElementById(fieldName).value.trim();

  if (fieldName === "name") {
    if (value === "") return "Please enter your name.";
    if (value.length < 3) return "Name must be at least 3 letters.";
    if (/\d/.test(value)) return "Name cannot have numbers.";
  }

  if (fieldName === "email") {
    if (value === "") return "Please enter your email.";
    if (!isValidEmail(value)) return "Please enter a valid email, like name@gmail.com.";
  }

  if (fieldName === "phone") {
    if (value === "") return "Please enter your phone number.";
    if (!isValidPhone(value)) return "Phone number must have 7 to 15 digits.";
  }

  if (fieldName === "date") {
    if (value === "") return "Please choose a date.";
    if (value < getToday()) return "Date cannot be in the past.";
  }

  if (fieldName === "pet" && value === "") return "Please choose your pet.";
  if (fieldName === "service" && value === "") return "Please choose a service.";

  return "";
}

// Checks one field and shows a red or green border
function checkField(fieldName) {
  const input = document.getElementById(fieldName);
  const errorBox = document.getElementById(fieldName + "Error");
  const error = getError(fieldName);

  errorBox.textContent = error;
  input.classList.toggle("is-invalid", error !== "");
  input.classList.toggle("is-valid", error === "");

  return error === "";
}

// Check each field when the user changes it and leaves it
fieldNames.forEach(function (fieldName) {
  document.getElementById(fieldName).addEventListener("change", function () {
    checkField(fieldName);
  });
});

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  bookingSuccess.classList.add("d-none");

  // Check all fields and remember the ones with errors
  const wrongFields = fieldNames.filter(function (fieldName) {
    return !checkField(fieldName);
  });

  // If something is wrong, go to the first wrong field and stop here
  if (wrongFields.length > 0) {
    document.getElementById(wrongFields[0]).focus();
    return;
  }

  // Everything is correct, so show the success message
  const name = document.getElementById("name").value.trim();
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;

  bookingSuccess.textContent = "Thank you, " + name + "! Your " + service + " request for " + date + " is complete.";
  bookingSuccess.classList.remove("d-none");

  // Clear the form
  bookingForm.reset();
  fieldNames.forEach(function (fieldName) {
    document.getElementById(fieldName).classList.remove("is-valid");
  });
});


// ========== 3. SUBSCRIBE FORM (FOOTER) ==========

const subscribeForm = document.getElementById("subscribeForm");

subscribeForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const input = document.getElementById("subscribeEmail");
  const message = document.getElementById("subscribeMessage");
  const email = input.value.trim();

  if (email === "") {
    message.textContent = "Please enter your email.";
    message.className = "subscribe-message error";
  } else if (!isValidEmail(email)) {
    message.textContent = "Please enter a valid email, like name@gmail.com.";
    message.className = "subscribe-message error";
  } else {
    message.textContent = "Thank you for subscribing!";
    message.className = "subscribe-message success";
    subscribeForm.reset();
  }
});


// ========== 4. FOOD ORDER BUTTONS ==========
// Fills the booking form with the chosen food and scrolls to it

document.querySelectorAll(".order-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    document.getElementById("service").value = "Food Order";
    checkField("service");
    document.getElementById("message").value = "I want to order: " + button.dataset.food;
    document.getElementById("booking").scrollIntoView();
  });
});


// ========== 5. SERVICES LIST ==========

const serviceTexts = {
  adoption: "Find a loving pet and give it a new home. We help you with every step.",
  fostering: "Give a pet a safe place to stay for a short time until it finds a family.",
  vaccination: "Keep your pet healthy with vaccines on time from our vet team.",
  grooming: "Bath, haircut, nail trim and brushing to keep your pet clean and happy."
};

const serviceButtons = document.querySelectorAll(".service-btn");

serviceButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Remove "active" from all buttons, then add it to the clicked one
    serviceButtons.forEach(function (item) {
      item.classList.remove("active");
    });
    button.classList.add("active");

    document.getElementById("serviceText").textContent = serviceTexts[button.dataset.service];
  });
});


// ========== 6. TESTIMONIALS ==========

const reviews = [
  {
    text: "Thanks for your patience to take care of my Pudding for the whole week. Great care taker. Will definitely send my Pudding to you for home boarding again.",
    name: "Shannon Pappert",
    job: "Adventure Traveller"
  },
  {
    text: "My cat Milo is usually afraid of new people, but he was calm and happy here. The grooming was excellent.",
    name: "Daniel Reed",
    job: "Cat Parent"
  },
  {
    text: "The food is fresh and my dog has more energy now. Booking was easy and the team was very friendly.",
    name: "Maria Lopez",
    job: "Dog Parent"
  }
];

let currentReview = 0;

document.getElementById("nextReview").addEventListener("click", function () {
  currentReview = currentReview + 1;

  // After the last review, go back to the first one
  if (currentReview === reviews.length) {
    currentReview = 0;
  }

  const review = reviews[currentReview];
  document.getElementById("reviewNumber").textContent = "0" + (currentReview + 1) + " -";
  document.getElementById("reviewText").textContent = review.text;
  document.getElementById("reviewName").textContent = review.name;
  document.getElementById("reviewJob").textContent = review.job;
});


// ========== 7. CLOSE MOBILE MENU AFTER CLICKING A LINK ==========

const menu = document.getElementById("menu");

menu.querySelectorAll('a[href^="#"]:not(.dropdown-toggle)').forEach(function (link) {
  link.addEventListener("click", function () {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
