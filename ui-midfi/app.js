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
    rooms: []
  };
  var draftFilters = {
    lecturers: [],
    rooms: []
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
      rooms: source.rooms.slice()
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
    activeFiltersText.textContent = parts.length > 0 ? parts.join(" | ") : "Keine aktiven Filter";
  }

  function writeDraftToForm() {
    if (!filterForm) return;
    var lecturerBoxes = filterForm.querySelectorAll('input[name="lecturer"]');
    var roomBoxes = filterForm.querySelectorAll('input[name="room"]');

    lecturerBoxes.forEach(function (box) {
      box.checked = draftFilters.lecturers.indexOf(box.value) > -1;
    });
    roomBoxes.forEach(function (box) {
      box.checked = draftFilters.rooms.indexOf(box.value) > -1;
    });
  }

  function readDraftFromForm() {
    if (!filterForm) return;
    var lecturerBoxes = filterForm.querySelectorAll('input[name="lecturer"]');
    var roomBoxes = filterForm.querySelectorAll('input[name="room"]');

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
        rooms: []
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

function setupMensaplan() {
  var mealList = document.getElementById("mealList");
  var mealEmptyState = document.getElementById("mealEmptyState");
  var mealErrorState = document.getElementById("mealErrorState");
  var activeMealFiltersText = document.getElementById("activeMealFiltersText");
  var openMealFilterSheetButton = document.getElementById("openMealFilterSheet");
  var closeMealFilterSheetButton = document.getElementById("closeMealFilterSheet");
  var applyMealFiltersButton = document.getElementById("applyMealFilters");
  var resetMealFiltersButton = document.getElementById("resetMealFilters");
  var mealFilterForm = document.getElementById("mealFilterForm");
  var mealFilterSheet = document.getElementById("mealFilterSheet");
  var mealSheetBackdrop = document.getElementById("mealSheetBackdrop");
  var mealDetailSheet = document.getElementById("mealDetailSheet");
  var closeMealDetailButton = document.getElementById("closeMealDetail");
  var toggleMensaErrorButton = document.getElementById("toggleMensaError");
  var toggleMensaEmptyButton = document.getElementById("toggleMensaEmpty");
  var retryMensaLoadButton = document.getElementById("retryMensaLoad");
  var mealDetailTitle = document.getElementById("mealDetailTitle");
  var mealDetailCategory = document.getElementById("mealDetailCategory");
  var mealDetailPrice = document.getElementById("mealDetailPrice");
  var mealDetailAllergens = document.getElementById("mealDetailAllergens");

  if (!mealList) return;

  var meals = [
    {
      name: "Haehnchen-Curry",
      category: "Fleisch",
      price: "3,50 EUR",
      allergens: ["Milch"]
    },
    {
      name: "Vegetarische Bowl",
      category: "Vegetarisch",
      price: "3,20 EUR",
      allergens: ["Nuesse"]
    },
    {
      name: "Gemuesesuppe",
      category: "Vegan",
      price: "2,90 EUR",
      allergens: ["Gluten"]
    }
  ];

  var appliedMealFilters = {
    categories: [],
    avoidAllergens: []
  };
  var draftMealFilters = {
    categories: [],
    avoidAllergens: []
  };
  var forceErrorState = false;
  var forceEmptyState = false;

  function cloneMealFilters(source) {
    return {
      categories: source.categories.slice(),
      avoidAllergens: source.avoidAllergens.slice()
    };
  }

  function updateMealFilterSummary() {
    var parts = [];
    if (appliedMealFilters.categories.length > 0) {
      parts.push("Kategorie: " + appliedMealFilters.categories.join(", "));
    }
    if (appliedMealFilters.avoidAllergens.length > 0) {
      parts.push("Ohne: " + appliedMealFilters.avoidAllergens.join(", "));
    }
    activeMealFiltersText.textContent = parts.length > 0 ? parts.join(" | ") : "Keine aktiven Filter";
  }

  function writeMealDraftToForm() {
    if (!mealFilterForm) return;
    var categoryBoxes = mealFilterForm.querySelectorAll('input[name="category"]');
    var allergenBoxes = mealFilterForm.querySelectorAll('input[name="allergen"]');

    categoryBoxes.forEach(function (box) {
      box.checked = draftMealFilters.categories.indexOf(box.value) > -1;
    });

    allergenBoxes.forEach(function (box) {
      box.checked = draftMealFilters.avoidAllergens.indexOf(box.value) > -1;
    });
  }

  function readMealDraftFromForm() {
    if (!mealFilterForm) return;
    var categoryBoxes = mealFilterForm.querySelectorAll('input[name="category"]');
    var allergenBoxes = mealFilterForm.querySelectorAll('input[name="allergen"]');

    draftMealFilters.categories = Array.prototype.slice
      .call(categoryBoxes)
      .filter(function (box) {
        return box.checked;
      })
      .map(function (box) {
        return box.value;
      });

    draftMealFilters.avoidAllergens = Array.prototype.slice
      .call(allergenBoxes)
      .filter(function (box) {
        return box.checked;
      })
      .map(function (box) {
        return box.value;
      });
  }

  function closeMealSheets() {
    mealFilterSheet.classList.remove("open");
    mealDetailSheet.classList.remove("open");
    mealSheetBackdrop.classList.remove("open");
  }

  function openMealFilterSheet() {
    draftMealFilters = cloneMealFilters(appliedMealFilters);
    writeMealDraftToForm();
    mealDetailSheet.classList.remove("open");
    mealFilterSheet.classList.add("open");
    mealSheetBackdrop.classList.add("open");
  }

  function renderMeals() {
    mealList.innerHTML = "";

    if (forceErrorState) {
      mealErrorState.style.display = "block";
      mealList.style.display = "none";
      mealEmptyState.style.display = "none";
      return;
    }

    mealErrorState.style.display = "none";

    var filtered = meals.slice();

    if (appliedMealFilters.categories.length > 0) {
      filtered = filtered.filter(function (meal) {
        return appliedMealFilters.categories.indexOf(meal.category) > -1;
      });
    }

    if (appliedMealFilters.avoidAllergens.length > 0) {
      filtered = filtered.filter(function (meal) {
        return !meal.allergens.some(function (allergen) {
          return appliedMealFilters.avoidAllergens.indexOf(allergen) > -1;
        });
      });
    }

    if (forceEmptyState) {
      filtered = [];
    }

    if (filtered.length === 0) {
      mealList.style.display = "none";
      mealEmptyState.style.display = "block";
      return;
    }

    mealEmptyState.style.display = "none";
    mealList.style.display = "block";

    filtered.forEach(function (meal) {
      var card = document.createElement("article");
      card.className = "card meal-card";
      card.dataset.name = meal.name;
      card.dataset.category = meal.category;
      card.dataset.price = meal.price;
      card.dataset.allergens = meal.allergens.join(", ") || "keine";

      var title = document.createElement("h2");
      title.textContent = meal.name;
      card.appendChild(title);

      var meta = document.createElement("div");
      meta.className = "meta";
      meta.textContent = meal.category + " · " + meal.price;
      card.appendChild(meta);

      var allergen = document.createElement("div");
      allergen.className = "meta";
      allergen.textContent = "Allergene: " + (meal.allergens.join(", ") || "keine");
      card.appendChild(allergen);

      mealList.appendChild(card);
    });
  }

  mealList.addEventListener("click", function (event) {
    var card = event.target.closest(".meal-card");
    if (!card) return;

    mealDetailTitle.textContent = card.dataset.name;
    mealDetailCategory.textContent = card.dataset.category;
    mealDetailPrice.textContent = card.dataset.price;
    mealDetailAllergens.textContent = card.dataset.allergens;
    mealFilterSheet.classList.remove("open");
    mealDetailSheet.classList.add("open");
    mealSheetBackdrop.classList.add("open");
  });

  if (closeMealDetailButton) {
    closeMealDetailButton.addEventListener("click", function () {
      mealDetailSheet.classList.remove("open");
      mealSheetBackdrop.classList.remove("open");
    });
  }

  if (openMealFilterSheetButton) {
    openMealFilterSheetButton.addEventListener("click", function () {
      openMealFilterSheet();
    });
  }

  if (closeMealFilterSheetButton) {
    closeMealFilterSheetButton.addEventListener("click", function () {
      closeMealSheets();
    });
  }

  if (mealSheetBackdrop) {
    mealSheetBackdrop.addEventListener("click", function () {
      closeMealSheets();
    });
  }

  if (applyMealFiltersButton) {
    applyMealFiltersButton.addEventListener("click", function () {
      readMealDraftFromForm();
      appliedMealFilters = cloneMealFilters(draftMealFilters);
      updateMealFilterSummary();
      forceEmptyState = false;
      renderMeals();
      closeMealSheets();
    });
  }

  if (resetMealFiltersButton) {
    resetMealFiltersButton.addEventListener("click", function () {
      draftMealFilters = {
        categories: [],
        avoidAllergens: []
      };
      writeMealDraftToForm();
    });
  }

  if (toggleMensaErrorButton) {
    toggleMensaErrorButton.addEventListener("click", function () {
      forceErrorState = !forceErrorState;
      if (forceErrorState) {
        forceEmptyState = false;
      }
      closeMealSheets();
      renderMeals();
    });
  }

  if (toggleMensaEmptyButton) {
    toggleMensaEmptyButton.addEventListener("click", function () {
      forceEmptyState = !forceEmptyState;
      if (forceEmptyState) {
        forceErrorState = false;
      }
      closeMealSheets();
      renderMeals();
    });
  }

  if (retryMensaLoadButton) {
    retryMensaLoadButton.addEventListener("click", function () {
      forceErrorState = false;
      closeMealSheets();
      renderMeals();
    });
  }

  updateMealFilterSummary();
  renderMeals();
}

document.addEventListener("DOMContentLoaded", function () {
  setupStundenplan();
  setupMensaplan();
});
