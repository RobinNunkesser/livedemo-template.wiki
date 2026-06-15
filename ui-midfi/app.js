function setupStundenplan() {
  var sheet = document.getElementById("detailSheet");
  var closeButton = document.getElementById("closeDetail");
  var viewButtons = document.querySelectorAll("[data-view]");
  var emptyToggle = document.getElementById("toggleEmpty");
  var openFilterSheetButton = document.getElementById("openFilterSheet");
  var filterSheet = document.getElementById("filterSheet");
  var closeFilterSheetButton = document.getElementById("closeFilterSheet");
  var applyFiltersButton = document.getElementById("applyFilters");
  var resetFiltersButton = document.getElementById("resetFilters");
  var filterForm = document.getElementById("filterForm");
  var sheetBackdrop = document.getElementById("sheetBackdrop");
  var activeFiltersText = document.getElementById("activeFiltersText");
  var list = document.getElementById("courseList");
  var emptyState = document.getElementById("emptyState");
  var scheduleRange = document.getElementById("scheduleRange");
  var detailTitle = document.getElementById("detailTitle");
  var detailTime = document.getElementById("detailTime");
  var detailRoom = document.getElementById("detailRoom");
  var detailLecturer = document.getElementById("detailLecturer");
  var detailRhythm = document.getElementById("detailRhythm");
  var activeView = "week";
  var appliedFilters = {
    lecturers: [],
    rooms: [],
    onlyRhythm14: false
  };
  var draftFilters = {
    lecturers: [],
    rooms: [],
    onlyRhythm14: false
  };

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

  function cloneFilters(source) {
    return {
      lecturers: source.lecturers.slice(),
      rooms: source.rooms.slice(),
      onlyRhythm14: source.onlyRhythm14
    };
  }

  function updateFilterSummary() {
    var parts = [];
    if (appliedFilters.lecturers.length > 0) {
      parts.push("Dozent: " + appliedFilters.lecturers.join(", "));
    }
    if (appliedFilters.rooms.length > 0) {
      parts.push("Raum: " + appliedFilters.rooms.join(", "));
    }
    if (appliedFilters.onlyRhythm14) {
      parts.push("Nur 14-taegig");
    }
    activeFiltersText.textContent = parts.length > 0 ? parts.join(" | ") : "Keine aktiven Filter";
  }

  function writeDraftToForm() {
    if (!filterForm) return;
    var lecturerBoxes = filterForm.querySelectorAll('input[name="lecturer"]');
    var roomBoxes = filterForm.querySelectorAll('input[name="room"]');
    var rhythmBox = filterForm.querySelector('input[name="rhythm14"]');

    lecturerBoxes.forEach(function (box) {
      box.checked = draftFilters.lecturers.indexOf(box.value) > -1;
    });
    roomBoxes.forEach(function (box) {
      box.checked = draftFilters.rooms.indexOf(box.value) > -1;
    });
    if (rhythmBox) {
      rhythmBox.checked = draftFilters.onlyRhythm14;
    }
  }

  function readDraftFromForm() {
    if (!filterForm) return;
    var lecturerBoxes = filterForm.querySelectorAll('input[name="lecturer"]');
    var roomBoxes = filterForm.querySelectorAll('input[name="room"]');
    var rhythmBox = filterForm.querySelector('input[name="rhythm14"]');

    draftFilters.lecturers = Array.prototype.slice
      .call(lecturerBoxes)
      .filter(function (box) {
        return box.checked;
      })
      .map(function (box) {
        return box.value;
      });

    draftFilters.rooms = Array.prototype.slice
      .call(roomBoxes)
      .filter(function (box) {
        return box.checked;
      })
      .map(function (box) {
        return box.value;
      });

    draftFilters.onlyRhythm14 = rhythmBox ? rhythmBox.checked : false;
  }

  function closeAllSheets() {
    sheet.classList.remove("open");
    filterSheet.classList.remove("open");
    sheetBackdrop.classList.remove("open");
  }

  function openFilterSheet() {
    draftFilters = cloneFilters(appliedFilters);
    writeDraftToForm();
    sheet.classList.remove("open");
    filterSheet.classList.add("open");
    sheetBackdrop.classList.add("open");
  }

  function renderCards() {
    var viewData = scheduleData[activeView];
    var courses = viewData.courses.slice();

    if (appliedFilters.onlyRhythm14) {
      courses = courses.filter(function (course) {
        return (course.rhythm || "").indexOf("14-taegig") > -1;
      });
    }

    if (appliedFilters.lecturers.length > 0) {
      courses = courses.filter(function (course) {
        return appliedFilters.lecturers.indexOf(course.lecturer) > -1;
      });
    }

    if (appliedFilters.rooms.length > 0) {
      courses = courses.filter(function (course) {
        return appliedFilters.rooms.indexOf(course.room) > -1;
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
      closeAllSheets();
    });
  });

  if (openFilterSheetButton) {
    openFilterSheetButton.addEventListener("click", function () {
      openFilterSheet();
    });
  }

  if (closeFilterSheetButton) {
    closeFilterSheetButton.addEventListener("click", function () {
      closeAllSheets();
    });
  }

  if (sheetBackdrop) {
    sheetBackdrop.addEventListener("click", function () {
      closeAllSheets();
    });
  }

  if (applyFiltersButton) {
    applyFiltersButton.addEventListener("click", function () {
      readDraftFromForm();
      appliedFilters = cloneFilters(draftFilters);
      updateFilterSummary();
      renderCards();
      closeAllSheets();
    });
  }

  if (resetFiltersButton) {
    resetFiltersButton.addEventListener("click", function () {
      draftFilters = {
        lecturers: [],
        rooms: [],
        onlyRhythm14: false
      };
      writeDraftToForm();
    });
  }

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
      closeAllSheets();
    });
  }

  updateFilterSummary();
  renderCards();
}

document.addEventListener("DOMContentLoaded", setupStundenplan);
