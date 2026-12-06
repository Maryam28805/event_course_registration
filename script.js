// ===== App data =====
const opportunities = [
  { id: 1, title: "Web Development Bootcamp", type: "Course", date: "12 January 2027", time: "10:00 AM – 12:00 PM", location: "Computer Lab 2", description: "Build a strong foundation in HTML, CSS, Bootstrap and JavaScript." },
  { id: 2, title: "Tech Innovation Meetup", type: "Event", date: "18 January 2027", time: "11:00 AM – 1:00 PM", location: "Main Auditorium", description: "Meet fellow students, share ideas and explore new technology trends." },
  { id: 3, title: "Introduction to Data Analytics", type: "Course", date: "22 January 2027", time: "9:00 AM – 11:00 AM", location: "Seminar Room A", description: "Explore data cleaning, visualization and useful analytical techniques." },
  { id: 4, title: "Career Guidance Session", type: "Event", date: "25 January 2027", time: "12:00 PM – 2:00 PM", location: "Conference Hall", description: "Get practical advice about CVs, interviews and career planning." },
  { id: 5, title: "UI/UX Design Basics", type: "Course", date: "2 February 2027", time: "10:00 AM – 12:00 PM", location: "Design Studio", description: "Learn design principles, wireframes and user-friendly interfaces." },
  { id: 6, title: "Student Networking Day", type: "Event", date: "8 February 2027", time: "1:00 PM – 3:00 PM", location: "University Lawn", description: "Connect with students from different departments and build your network." }
];

let selectedFilter = "All";
let registrations = [];

// ===== Function with a return value =====
function getOpportunityById(opportunityId) {
  return opportunities.find(function (item) {
    return item.id === Number(opportunityId);
  });
}

// ===== Function with parameters: build an opportunity card =====
function createOpportunityCard(item) {
  const label = item.type === "Course" ? "COURSE" : "EVENT";
  return `
    <div class="col-md-6 col-lg-4 opportunity-item">
      <article class="opportunity-card">
        <div class="card-band"></div>
        <div class="card-body-custom">
          <span class="category-pill">${label}</span>
          <h3 class="h5 fw-bold mt-3">${item.title}</h3>
          <p class="text-secondary">${item.description}</p>
          <p class="opportunity-meta mb-1">📅 ${item.date}</p>
          <p class="opportunity-meta mb-1">◷ ${item.time}</p>
          <p class="opportunity-meta mb-3">⌖ ${item.location}</p>
          <button class="btn btn-outline-primary btn-sm register-choice" data-id="${item.id}" type="button">Register for this</button>
        </div>
      </article>
    </div>`;
}

// ===== jQuery ready, rendering and selectors =====
$(document).ready(function () {
  // Tag selector: set a small visual property on all paragraphs in the cards.
  $("p").attr("data-page", "campus-connect");

  // ID selector: update the number of available opportunities.
  $("#opportunityCount").text(opportunities.length);

  // Class selector: render cards and use append() for dynamic content.
  renderOpportunities();

  // Attribute selector: change the registration link/button title attribute.
  $("[data-filter]").attr("title", "Filter opportunities by type");

  // Populate the registration dropdown.
  opportunities.forEach(function (item) {
    $("#opportunitySelect").append(
      `<option value="${item.id}">${item.title} (${item.type})</option>`
    );
  });

  // Event 1: click on category filter buttons.
  $(".btn-filter").on("click", function () {
    $(".btn-filter").removeClass("active");
    $(this).addClass("active");
    selectedFilter = $(this).attr("data-filter");
    renderOpportunities();
  });

  // Event 2: input event for live search.
  $("#searchInput").on("input", function () {
    renderOpportunities();
  });

  // Event 3: submit event with JavaScript form validation.
  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();
    submitRegistration();
  });

  // Event 4: click on a card's registration button.
  $("#opportunityList").on("click", ".register-choice", function () {
    const chosenId = $(this).attr("data-id");
    $("#opportunitySelect").val(chosenId);
    $("html, body").animate({ scrollTop: $("#register").offset().top - 70 }, 500);
    $("#fullName").trigger("focus");
  });

  // jQuery effect 1: slideToggle the registrations panel.
  $("#toggleRegistrations").on("click", function () {
    $("#registrationsPanel").slideToggle(300);
  });

  // jQuery effect 2: fadeIn/fadeOut the success message.
  // jQuery effect 3: fadeOut used for clearing validation feedback below.

  // Extra feature: dark mode toggle.
  $("#themeToggle").on("click", function () {
    $("body").toggleClass("dark-mode");
    const darkModeEnabled = $("body").hasClass("dark-mode");
    $(this).text(darkModeEnabled ? "Light mode" : "Dark mode");
    $(this).prop("aria-pressed", darkModeEnabled);
  });

  // Mouseover event: highlight the hero information card.
  $(".hero-card").on("mouseover", function () {
    $(this).css("border-color", "rgba(255,255,255,.65)");
  }).on("mouseout", function () {
    $(this).css("border-color", "rgba(255,255,255,.25)");
  });
});

// ===== Display cards using append() and remove() =====
function renderOpportunities() {
  const searchText = $("#searchInput").val() || "";
  const normalizedSearch = searchText.toLowerCase();

  // remove() clears old cards before the filtered cards are appended.
  $("#opportunityList").children().remove();

  const filteredItems = opportunities.filter(function (item) {
    const matchesType = selectedFilter === "All" || item.type === selectedFilter;
    const matchesSearch = item.title.toLowerCase().includes(normalizedSearch) ||
      item.type.toLowerCase().includes(normalizedSearch) ||
      item.description.toLowerCase().includes(normalizedSearch);
    return matchesType && matchesSearch;
  });

  filteredItems.forEach(function (item) {
    $("#opportunityList").append(createOpportunityCard(item));
  });

  $("#noResults").toggleClass("d-none", filteredItems.length !== 0);
}

// ===== Form validation and registration =====
function validateRegistration(name, email, password, opportunityId) {
  if (!name.trim() || !email.trim() || !password || !opportunityId) {
    return "Please complete all required fields.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return "Please enter a valid email address.";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters long.";
  }

  if (!getOpportunityById(opportunityId)) {
    return "Please select a valid event or course.";
  }

  return "";
}

function submitRegistration() {
  const name = $("#fullName").val();
  const email = $("#email").val();
  const password = $("#password").val();
  const opportunityId = $("#opportunitySelect").val();
  const errorMessage = validateRegistration(name, email, password, opportunityId);

  if (errorMessage) {
    $("#successMessage").addClass("d-none");
    $("#formError").text(errorMessage).removeClass("d-none").hide().fadeIn(250);
    return;
  }

  const selectedOpportunity = getOpportunityById(opportunityId);
  const newRegistration = {
    name: name.trim(),
    email: email.trim(),
    opportunityTitle: selectedOpportunity.title,
    type: selectedOpportunity.type
  };

  registrations.push(newRegistration);
  addRegistrationToPage(newRegistration);

  $("#formError").fadeOut(150, function () {
    $(this).addClass("d-none").text("");
  });
  $("#successMessage").removeClass("d-none").hide().fadeIn(350);
  $("#registrationCount").text(registrations.length);
  $("#modalMessage").text(`${newRegistration.name}, you are registered for ${newRegistration.opportunityTitle}.`);
  bootstrap.Modal.getOrCreateInstance(document.getElementById("confirmationModal")).show();

  // Clear form fields after successful registration.
  $("#registrationForm")[0].reset();
}

// ===== Dynamic registration list =====
function addRegistrationToPage(registration) {
  $("#emptyRegistrations").hide();
  const listItem = $(`
    <li class="list-group-item registration-item d-flex justify-content-between align-items-center flex-wrap gap-2">
      <div>
        <strong>${registration.name}</strong>
        <div class="small text-secondary">${registration.opportunityTitle} · ${registration.type}</div>
      </div>
      <button class="btn btn-sm btn-outline-danger remove-registration" type="button">Remove</button>
    </li>
  `);

  // append() adds the new registration dynamically.
  $("#registrationList").append(listItem);

  // Remove button uses remove() to delete the selected registration.
  listItem.find(".remove-registration").on("click", function () {
    const index = listItem.index();
    registrations.splice(index, 1);
    listItem.remove();
    $("#registrationCount").text(registrations.length);
    if (registrations.length === 0) {
      $("#emptyRegistrations").show();
    }
  });
}
