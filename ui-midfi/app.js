function setupStundenplan() {
  var sheet = document.getElementById("detailSheet");
  var closeButton = document.getElementById("closeDetail");
  var viewButtons = document.querySelectorAll("[data-view]");
  var chips = document.querySelectorAll(".chip");
  var emptyToggle = document.getElementById("toggleEmpty");
  var list = document.getElementById("courseList");
  var emptyState = document.getElementById("emptyState");
  var scheduleRange = document.getElementById("scheduleRange");
  var detailTitle = document.getElementById("detailTitle");
  var detailTime = document.getElementById("detailTime");
  var detailRoom = document.getElementById("detailRoom");
  var detailLecturer = document.getElementById("detailLecturer");
  var detailRhythm = document.getElementById("detailRhythm");
  var activeView = "week";

  var scheduleData = {
    week: {
      range: "KW 24 · Mo 10.06. bis So 16.06.",
      courses: [
        {
          name: "Mathe 1",
          time: "Mo 08:00-09:30",
          room: "Raum 101",
          lecturer: "Dr. M.",
          rhythm: "14-taegig, gKW",
          badge: "gKW"
        },
        {
          name: "Programmieren",
          time: "Mo 10:00-11:30",
          room: "Raum 202",
          lecturer: "Prof. S.",
          rhythm: "woechentlich"
        },
        {
          name: "Englisch",
          time: "Di 14:00-15:30",
          room: "Raum 303",
          lecturer: "Prof. J.",
          rhythm: "14-taegig, uKW",
          badge: "uKW"
        }
      ]
    },
    day: {
      range: "Mo 10.06. · Tagesansicht",
      courses: [
        {
          name: "Mathe 1",
          time: "08:00-09:30",
          room: "Raum 101",
          lecturer: "Dr. M.",
          rhythm: "14-taegig, gKW",
          badge: "gKW"
        },
        {
          name: "Programmieren",
          time: "10:00-11:30",
          room: "Raum 202",
          lecturer: "Prof. S.",
          rhythm: "woechentlich"
        }
      ]
    }
  };

  if (!sheet) return;

  function renderCards() {
    var viewData = scheduleData[activeView];
    var activeFilters = Array.prototype.slice
      .call(document.querySelectorAll(".chip.active"))
      .map(function (chip) {
        return chip.textContent.toLowerCase();
      });

    var courses = viewData.courses.slice();

    if (activeFilters.indexOf("14-taegig") > -1) {
      courses = courses.filter(function (course) {
        return (course.rhythm || "").indexOf("14-taegig") > -1;
      });
    }

    scheduleRange.textContent = viewData.range;
    list.innerHTML = "";

    courses.forEach(function (course) {
      var card = document.createElement("article");
      card.className = "card course-card";
      card.dataset.name = course.name;
      card.dataset.time = course.time;
      card.dataset.room = course.room;
      card.dataset.lecturer = course.lecturer;
      card.dataset.rhythm = course.rhythm || "woechentlich";

      var title = document.createElement("h2");
      title.textContent = course.name;
      card.appendChild(title);

      var meta = document.createElement("div");
      meta.className = "meta";
      meta.textContent = course.time + " · " + course.room + " · " + course.lecturer;
      card.appendChild(meta);

      if (course.badge) {
        var badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = course.badge;
        card.appendChild(badge);
      }

      list.appendChild(card);
    });

    if (courses.length === 0) {
      emptyState.style.display = "block";
      list.style.display = "none";
    } else {
      emptyState.style.display = "none";
      list.style.display = "block";
    }
  }

  list.addEventListener("click", function (event) {
    var card = event.target.closest(".course-card");
    if (!card) return;

    detailTitle.textContent = card.dataset.name;
    detailTime.textContent = card.dataset.time;
    detailRoom.textContent = card.dataset.room;
    detailLecturer.textContent = card.dataset.lecturer;
    detailRhythm.textContent = card.dataset.rhythm || "woechentlich";
    sheet.classList.add("open");
  });

  closeButton.addEventListener("click", function () {
    sheet.classList.remove("open");
  });

  viewButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      viewButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      button.classList.add("active");
      activeView = button.dataset.view;
      renderCards();
      sheet.classList.remove("open");
    });
  });

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chip.classList.toggle("active");
      renderCards();
      sheet.classList.remove("open");
    });
  });

  if (emptyToggle) {
    emptyToggle.addEventListener("click", function () {
      var isHidden = emptyState.style.display === "none";
      if (isHidden) {
        emptyState.style.display = "block";
        list.style.display = "none";
      } else {
        emptyState.style.display = "none";
        list.style.display = "block";
      }
      sheet.classList.remove("open");
    });
  }

  renderCards();
}

document.addEventListener("DOMContentLoaded", setupStundenplan);
