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

function setupUebungsaufgaben() {
  var taskList = document.getElementById("taskList");
  var taskEmptyState = document.getElementById("taskEmptyState");
  var taskErrorState = document.getElementById("taskErrorState");
  var activeTaskFiltersText = document.getElementById("activeTaskFiltersText");
  var openTaskFilterSheetButton = document.getElementById("openTaskFilterSheet");
  var closeTaskFilterSheetButton = document.getElementById("closeTaskFilterSheet");
  var applyTaskFiltersButton = document.getElementById("applyTaskFilters");
  var resetTaskFiltersButton = document.getElementById("resetTaskFilters");
  var taskFilterForm = document.getElementById("taskFilterForm");
  var taskSheetBackdrop = document.getElementById("taskSheetBackdrop");
  var taskFilterSheet = document.getElementById("taskFilterSheet");
  var taskDetailSheet = document.getElementById("taskDetailSheet");
  var taskEditorSheet = document.getElementById("taskEditorSheet");
  var closeTaskDetailButton = document.getElementById("closeTaskDetail");
  var openTaskEditorFromDetailButton = document.getElementById("openTaskEditorFromDetail");
  var markTaskDoneFromDetailButton = document.getElementById("markTaskDoneFromDetail");
  var openTaskEditorNewButton = document.getElementById("openTaskEditorNew");
  var saveTaskEditorButton = document.getElementById("saveTaskEditor");
  var closeTaskEditorButton = document.getElementById("closeTaskEditor");
  var toggleTaskEmptyButton = document.getElementById("toggleTaskEmpty");
  var toggleTaskErrorButton = document.getElementById("toggleTaskError");
  var retryTaskLoadButton = document.getElementById("retryTaskLoad");
  var taskDetailTitle = document.getElementById("taskDetailTitle");
  var taskDetailCourse = document.getElementById("taskDetailCourse");
  var taskDetailDeadline = document.getElementById("taskDetailDeadline");
  var taskDetailPriority = document.getElementById("taskDetailPriority");
  var taskDetailStatus = document.getElementById("taskDetailStatus");
  var taskDetailDescription = document.getElementById("taskDetailDescription");
  var taskEditorTitle = document.getElementById("taskEditorTitle");
  var taskEditorName = document.getElementById("taskEditorName");
  var taskEditorCourse = document.getElementById("taskEditorCourse");
  var taskEditorDeadline = document.getElementById("taskEditorDeadline");
  var taskEditorPriority = document.getElementById("taskEditorPriority");
  var taskEditorStatus = document.getElementById("taskEditorStatus");
  var taskEditorDescription = document.getElementById("taskEditorDescription");

  if (!taskList) return;

  var tasks = [
    {
      id: "t1",
      name: "Mathe Blatt 3",
      course: "Mathe 1",
      deadline: "24.06.",
      priority: "hoch",
      status: "offen",
      description: "Aufgaben 1 bis 10 bearbeiten."
    },
    {
      id: "t2",
      name: "Programmieraufgabe 2",
      course: "Programmieren",
      deadline: "22.06.",
      priority: "normal",
      status: "offen",
      description: "Repository vorbereiten und Unit-Test schreiben."
    },
    {
      id: "t3",
      name: "Vocabulary Sheet",
      course: "Englisch",
      deadline: "20.06.",
      priority: "niedrig",
      status: "erledigt",
      description: "Liste lernen und Uebung machen."
    }
  ];

  var appliedTaskFilters = {
    courses: [],
    priorities: [],
    statuses: []
  };
  var draftTaskFilters = {
    courses: [],
    priorities: [],
    statuses: []
  };
  var selectedTaskId = null;
  var editorTaskId = null;
  var forceTaskEmpty = false;
  var forceTaskError = false;

  function cloneTaskFilters(source) {
    return {
      courses: source.courses.slice(),
      priorities: source.priorities.slice(),
      statuses: source.statuses.slice()
    };
  }

  function closeTaskSheets() {
    taskFilterSheet.classList.remove("open");
    taskDetailSheet.classList.remove("open");
    taskEditorSheet.classList.remove("open");
    taskSheetBackdrop.classList.remove("open");
  }

  function getTaskById(id) {
    return tasks.find(function (task) {
      return task.id === id;
    });
  }

  function updateTaskFilterSummary() {
    var parts = [];
    if (appliedTaskFilters.courses.length > 0) {
      parts.push("Kurs: " + appliedTaskFilters.courses.join(", "));
    }
    if (appliedTaskFilters.priorities.length > 0) {
      parts.push("Prioritaet: " + appliedTaskFilters.priorities.join(", "));
    }
    if (appliedTaskFilters.statuses.length > 0) {
      parts.push("Status: " + appliedTaskFilters.statuses.join(", "));
    }
    activeTaskFiltersText.textContent = parts.length > 0 ? parts.join(" | ") : "Keine aktiven Filter";
  }

  function writeTaskDraftToForm() {
    if (!taskFilterForm) return;
    var courseBoxes = taskFilterForm.querySelectorAll('input[name="course"]');
    var priorityBoxes = taskFilterForm.querySelectorAll('input[name="priority"]');
    var statusBoxes = taskFilterForm.querySelectorAll('input[name="status"]');

    courseBoxes.forEach(function (box) {
      box.checked = draftTaskFilters.courses.indexOf(box.value) > -1;
    });
    priorityBoxes.forEach(function (box) {
      box.checked = draftTaskFilters.priorities.indexOf(box.value) > -1;
    });
    statusBoxes.forEach(function (box) {
      box.checked = draftTaskFilters.statuses.indexOf(box.value) > -1;
    });
  }

  function readTaskDraftFromForm() {
    if (!taskFilterForm) return;
    var courseBoxes = taskFilterForm.querySelectorAll('input[name="course"]');
    var priorityBoxes = taskFilterForm.querySelectorAll('input[name="priority"]');
    var statusBoxes = taskFilterForm.querySelectorAll('input[name="status"]');

    draftTaskFilters.courses = Array.prototype.slice
      .call(courseBoxes)
      .filter(function (box) {
        return box.checked;
      })
      .map(function (box) {
        return box.value;
      });

    draftTaskFilters.priorities = Array.prototype.slice
      .call(priorityBoxes)
      .filter(function (box) {
        return box.checked;
      })
      .map(function (box) {
        return box.value;
      });

    draftTaskFilters.statuses = Array.prototype.slice
      .call(statusBoxes)
      .filter(function (box) {
        return box.checked;
      })
      .map(function (box) {
        return box.value;
      });
  }

  function openTaskFilterSheet() {
    draftTaskFilters = cloneTaskFilters(appliedTaskFilters);
    writeTaskDraftToForm();
    taskFilterSheet.classList.add("open");
    taskDetailSheet.classList.remove("open");
    taskEditorSheet.classList.remove("open");
    taskSheetBackdrop.classList.add("open");
  }

  function openTaskDetail(taskId) {
    var task = getTaskById(taskId);
    if (!task) return;
    selectedTaskId = taskId;
    taskDetailTitle.textContent = task.name;
    taskDetailCourse.textContent = task.course;
    taskDetailDeadline.textContent = task.deadline;
    taskDetailPriority.textContent = task.priority;
    taskDetailStatus.textContent = task.status;
    taskDetailDescription.textContent = task.description;
    taskFilterSheet.classList.remove("open");
    taskEditorSheet.classList.remove("open");
    taskDetailSheet.classList.add("open");
    taskSheetBackdrop.classList.add("open");
  }

  function openTaskEditor(taskId) {
    var task = taskId ? getTaskById(taskId) : null;
    editorTaskId = task ? task.id : null;

    if (task) {
      taskEditorTitle.textContent = "Aufgabe bearbeiten";
      taskEditorName.value = task.name;
      taskEditorCourse.value = task.course;
      taskEditorDeadline.value = task.deadline;
      taskEditorPriority.value = task.priority;
      taskEditorStatus.value = task.status;
      taskEditorDescription.value = task.description;
    } else {
      taskEditorTitle.textContent = "Neue Aufgabe";
      taskEditorName.value = "";
      taskEditorCourse.value = "";
      taskEditorDeadline.value = "";
      taskEditorPriority.value = "normal";
      taskEditorStatus.value = "offen";
      taskEditorDescription.value = "";
    }

    taskDetailSheet.classList.remove("open");
    taskFilterSheet.classList.remove("open");
    taskEditorSheet.classList.add("open");
    taskSheetBackdrop.classList.add("open");
  }

  function renderTasks() {
    taskList.innerHTML = "";

    if (forceTaskError) {
      taskErrorState.style.display = "block";
      taskList.style.display = "none";
      taskEmptyState.style.display = "none";
      return;
    }

    taskErrorState.style.display = "none";

    var filtered = tasks.slice();
    filtered.sort(function (a, b) {
      return a.deadline.localeCompare(b.deadline);
    });

    if (appliedTaskFilters.courses.length > 0) {
      filtered = filtered.filter(function (task) {
        return appliedTaskFilters.courses.indexOf(task.course) > -1;
      });
    }

    if (appliedTaskFilters.priorities.length > 0) {
      filtered = filtered.filter(function (task) {
        return appliedTaskFilters.priorities.indexOf(task.priority) > -1;
      });
    }

    if (appliedTaskFilters.statuses.length > 0) {
      filtered = filtered.filter(function (task) {
        return appliedTaskFilters.statuses.indexOf(task.status) > -1;
      });
    }

    if (forceTaskEmpty) {
      filtered = [];
    }

    if (filtered.length === 0) {
      taskList.style.display = "none";
      taskEmptyState.style.display = "block";
      return;
    }

    taskList.style.display = "block";
    taskEmptyState.style.display = "none";

    filtered.forEach(function (task) {
      var card = document.createElement("article");
      card.className = "card task-card" + (task.status === "erledigt" ? " task-done" : "");
      card.dataset.id = task.id;

      var row = document.createElement("div");
      row.className = "task-row";

      var toggle = document.createElement("button");
      toggle.className = "task-toggle";
      toggle.type = "button";
      toggle.dataset.action = "toggle";
      toggle.textContent = task.status === "erledigt" ? "✓" : "";

      var content = document.createElement("div");
      content.className = "task-content";

      var title = document.createElement("h2");
      title.textContent = task.name;
      content.appendChild(title);

      var meta = document.createElement("div");
      meta.className = "meta";
      meta.textContent = task.deadline + " · " + task.course;
      content.appendChild(meta);

      var tags = document.createElement("div");
      tags.className = "task-meta-tags";

      var priorityBadge = document.createElement("span");
      priorityBadge.className = "badge";
      priorityBadge.textContent = "Prioritaet: " + task.priority;
      tags.appendChild(priorityBadge);

      var statusBadge = document.createElement("span");
      statusBadge.className = "badge";
      statusBadge.textContent = "Status: " + task.status;
      tags.appendChild(statusBadge);

      content.appendChild(tags);
      row.appendChild(toggle);
      row.appendChild(content);
      card.appendChild(row);
      taskList.appendChild(card);
    });
  }

  taskList.addEventListener("click", function (event) {
    var card = event.target.closest(".task-card");
    if (!card) return;
    var taskId = card.dataset.id;
    var actionToggle = event.target.closest("[data-action='toggle']");

    if (actionToggle) {
      var task = getTaskById(taskId);
      if (!task) return;
      task.status = task.status === "erledigt" ? "offen" : "erledigt";
      renderTasks();
      return;
    }

    openTaskDetail(taskId);
  });

  if (openTaskFilterSheetButton) {
    openTaskFilterSheetButton.addEventListener("click", function () {
      openTaskFilterSheet();
    });
  }

  if (closeTaskFilterSheetButton) {
    closeTaskFilterSheetButton.addEventListener("click", function () {
      closeTaskSheets();
    });
  }

  if (taskSheetBackdrop) {
    taskSheetBackdrop.addEventListener("click", function () {
      closeTaskSheets();
    });
  }

  if (applyTaskFiltersButton) {
    applyTaskFiltersButton.addEventListener("click", function () {
      readTaskDraftFromForm();
      appliedTaskFilters = cloneTaskFilters(draftTaskFilters);
      updateTaskFilterSummary();
      forceTaskEmpty = false;
      renderTasks();
      closeTaskSheets();
    });
  }

  if (resetTaskFiltersButton) {
    resetTaskFiltersButton.addEventListener("click", function () {
      draftTaskFilters = {
        courses: [],
        priorities: [],
        statuses: []
      };
      writeTaskDraftToForm();
    });
  }

  if (closeTaskDetailButton) {
    closeTaskDetailButton.addEventListener("click", function () {
      taskDetailSheet.classList.remove("open");
      taskSheetBackdrop.classList.remove("open");
    });
  }

  if (openTaskEditorFromDetailButton) {
    openTaskEditorFromDetailButton.addEventListener("click", function () {
      if (!selectedTaskId) return;
      openTaskEditor(selectedTaskId);
    });
  }

  if (openTaskEditorNewButton) {
    openTaskEditorNewButton.addEventListener("click", function () {
      openTaskEditor(null);
    });
  }

  if (closeTaskEditorButton) {
    closeTaskEditorButton.addEventListener("click", function () {
      closeTaskSheets();
    });
  }

  if (saveTaskEditorButton) {
    saveTaskEditorButton.addEventListener("click", function () {
      var updated = {
        id: editorTaskId || "task_" + String(Date.now()),
        name: taskEditorName.value || "Neue Aufgabe",
        course: taskEditorCourse.value || "Allgemein",
        deadline: taskEditorDeadline.value || "offen",
        priority: taskEditorPriority.value || "normal",
        status: taskEditorStatus.value || "offen",
        description: taskEditorDescription.value || ""
      };

      if (editorTaskId) {
        var index = tasks.findIndex(function (task) {
          return task.id === editorTaskId;
        });
        if (index > -1) {
          tasks[index] = updated;
        }
      } else {
        tasks.unshift(updated);
      }

      closeTaskSheets();
      renderTasks();
    });
  }

  if (markTaskDoneFromDetailButton) {
    markTaskDoneFromDetailButton.addEventListener("click", function () {
      if (!selectedTaskId) return;
      var task = getTaskById(selectedTaskId);
      if (!task) return;
      task.status = "erledigt";
      closeTaskSheets();
      renderTasks();
    });
  }

  if (toggleTaskEmptyButton) {
    toggleTaskEmptyButton.addEventListener("click", function () {
      forceTaskEmpty = !forceTaskEmpty;
      if (forceTaskEmpty) {
        forceTaskError = false;
      }
      closeTaskSheets();
      renderTasks();
    });
  }

  if (toggleTaskErrorButton) {
    toggleTaskErrorButton.addEventListener("click", function () {
      forceTaskError = !forceTaskError;
      if (forceTaskError) {
        forceTaskEmpty = false;
      }
      closeTaskSheets();
      renderTasks();
    });
  }

  if (retryTaskLoadButton) {
    retryTaskLoadButton.addEventListener("click", function () {
      forceTaskError = false;
      closeTaskSheets();
      renderTasks();
    });
  }

  updateTaskFilterSummary();
  renderTasks();
}

function setupDozentenliste() {
  var lecturerList = document.getElementById("lecturerList");
  var lecturerSearch = document.getElementById("lecturerSearch");
  var activeLecturerFiltersText = document.getElementById("activeLecturerFiltersText");
  var lecturerEmptyState = document.getElementById("lecturerEmptyState");
  var lecturerPartialState = document.getElementById("lecturerPartialState");
  var openLecturerFilterSheetButton = document.getElementById("openLecturerFilterSheet");
  var closeLecturerFilterSheetButton = document.getElementById("closeLecturerFilterSheet");
  var applyLecturerFiltersButton = document.getElementById("applyLecturerFilters");
  var resetLecturerFiltersButton = document.getElementById("resetLecturerFilters");
  var lecturerFilterForm = document.getElementById("lecturerFilterForm");
  var lecturerFilterSheet = document.getElementById("lecturerFilterSheet");
  var lecturerDetailSheet = document.getElementById("lecturerDetailSheet");
  var closeLecturerDetailButton = document.getElementById("closeLecturerDetail");
  var lecturerSheetBackdrop = document.getElementById("lecturerSheetBackdrop");
  var toggleLecturerPartialButton = document.getElementById("toggleLecturerPartial");
  var toggleLecturerEmptyButton = document.getElementById("toggleLecturerEmpty");
  var lecturerDetailName = document.getElementById("lecturerDetailName");
  var lecturerDetailDepartment = document.getElementById("lecturerDetailDepartment");
  var lecturerDetailEmail = document.getElementById("lecturerDetailEmail");
  var lecturerDetailOfficeHours = document.getElementById("lecturerDetailOfficeHours");
  var lecturerDetailOffice = document.getElementById("lecturerDetailOffice");
  var lecturerDetailCourses = document.getElementById("lecturerDetailCourses");
  var contactLecturerButton = document.getElementById("contactLecturerButton");

  if (!lecturerList) return;

  var lecturers = [
    {
      id: "l1",
      name: "Prof. Dr. Schmidt",
      department: "Informatik",
      email: "schmidt@uni.de",
      officeHours: "Mo 10-12",
      office: "Raum 201",
      courses: ["Programmieren"]
    },
    {
      id: "l2",
      name: "Dr. Mueller",
      department: "Mathematik",
      email: "mueller@uni.de",
      officeHours: "Di 09-11",
      office: "Raum 305",
      courses: ["Mathe 1"]
    },
    {
      id: "l3",
      name: "Prof. Jones",
      department: "Sprachen",
      email: "jones@uni.de",
      officeHours: "nicht gepflegt",
      office: "Raum 120",
      courses: ["Englisch"]
    }
  ];

  var appliedLecturerFilters = {
    departments: [],
    courses: []
  };
  var draftLecturerFilters = {
    departments: [],
    courses: []
  };
  var selectedLecturerId = null;
  var forceLecturerEmpty = false;
  var forceLecturerPartial = false;

  function cloneLecturerFilters(source) {
    return {
      departments: source.departments.slice(),
      courses: source.courses.slice()
    };
  }

  function closeLecturerSheets() {
    lecturerFilterSheet.classList.remove("open");
    lecturerDetailSheet.classList.remove("open");
    lecturerSheetBackdrop.classList.remove("open");
  }

  function getLecturerById(id) {
    return lecturers.find(function (lecturer) {
      return lecturer.id === id;
    });
  }

  function updateLecturerFilterSummary() {
    var parts = [];
    if (appliedLecturerFilters.departments.length > 0) {
      parts.push("Fachbereich: " + appliedLecturerFilters.departments.join(", "));
    }
    if (appliedLecturerFilters.courses.length > 0) {
      parts.push("Kurs: " + appliedLecturerFilters.courses.join(", "));
    }
    activeLecturerFiltersText.textContent = parts.length > 0 ? parts.join(" | ") : "Keine aktiven Filter";
  }

  function writeLecturerDraftToForm() {
    if (!lecturerFilterForm) return;
    var departmentBoxes = lecturerFilterForm.querySelectorAll('input[name="department"]');
    var courseBoxes = lecturerFilterForm.querySelectorAll('input[name="course"]');

    departmentBoxes.forEach(function (box) {
      box.checked = draftLecturerFilters.departments.indexOf(box.value) > -1;
    });
    courseBoxes.forEach(function (box) {
      box.checked = draftLecturerFilters.courses.indexOf(box.value) > -1;
    });
  }

  function readLecturerDraftFromForm() {
    if (!lecturerFilterForm) return;
    var departmentBoxes = lecturerFilterForm.querySelectorAll('input[name="department"]');
    var courseBoxes = lecturerFilterForm.querySelectorAll('input[name="course"]');

    draftLecturerFilters.departments = Array.prototype.slice
      .call(departmentBoxes)
      .filter(function (box) {
        return box.checked;
      })
      .map(function (box) {
        return box.value;
      });

    draftLecturerFilters.courses = Array.prototype.slice
      .call(courseBoxes)
      .filter(function (box) {
        return box.checked;
      })
      .map(function (box) {
        return box.value;
      });
  }

  function openLecturerFilterSheet() {
    draftLecturerFilters = cloneLecturerFilters(appliedLecturerFilters);
    writeLecturerDraftToForm();
    lecturerDetailSheet.classList.remove("open");
    lecturerFilterSheet.classList.add("open");
    lecturerSheetBackdrop.classList.add("open");
  }

  function openLecturerDetail(lecturerId) {
    var lecturer = getLecturerById(lecturerId);
    if (!lecturer) return;
    selectedLecturerId = lecturerId;
    lecturerDetailName.textContent = lecturer.name;
    lecturerDetailDepartment.textContent = lecturer.department;
    lecturerDetailEmail.textContent = lecturer.email;
    lecturerDetailOfficeHours.textContent = lecturer.officeHours;
    lecturerDetailOffice.textContent = lecturer.office;
    lecturerDetailCourses.textContent = lecturer.courses.join(", ");
    lecturerFilterSheet.classList.remove("open");
    lecturerDetailSheet.classList.add("open");
    lecturerSheetBackdrop.classList.add("open");
  }

  function renderLecturers() {
    lecturerList.innerHTML = "";
    var searchText = (lecturerSearch.value || "").trim().toLowerCase();
    var filtered = lecturers.slice();

    if (searchText.length > 0) {
      filtered = filtered.filter(function (lecturer) {
        return lecturer.name.toLowerCase().indexOf(searchText) > -1;
      });
    }

    if (appliedLecturerFilters.departments.length > 0) {
      filtered = filtered.filter(function (lecturer) {
        return appliedLecturerFilters.departments.indexOf(lecturer.department) > -1;
      });
    }

    if (appliedLecturerFilters.courses.length > 0) {
      filtered = filtered.filter(function (lecturer) {
        return lecturer.courses.some(function (course) {
          return appliedLecturerFilters.courses.indexOf(course) > -1;
        });
      });
    }

    if (forceLecturerEmpty) {
      filtered = [];
    }

    if (filtered.length === 0) {
      lecturerList.style.display = "none";
      lecturerEmptyState.style.display = "block";
    } else {
      lecturerList.style.display = "block";
      lecturerEmptyState.style.display = "none";
    }

    lecturerPartialState.style.display = forceLecturerPartial ? "block" : "none";

    filtered.forEach(function (lecturer) {
      var card = document.createElement("article");
      card.className = "card lecturer-card";
      card.dataset.id = lecturer.id;

      var title = document.createElement("h2");
      title.textContent = lecturer.name;
      card.appendChild(title);

      var meta = document.createElement("div");
      meta.className = "meta";
      meta.textContent = lecturer.department + " · " + lecturer.email;
      card.appendChild(meta);

      var tag = document.createElement("span");
      tag.className = "badge";
      tag.textContent = "Kurse: " + lecturer.courses.join(", ");
      card.appendChild(tag);

      lecturerList.appendChild(card);
    });
  }

  lecturerList.addEventListener("click", function (event) {
    var card = event.target.closest(".lecturer-card");
    if (!card) return;
    openLecturerDetail(card.dataset.id);
  });

  if (lecturerSearch) {
    lecturerSearch.addEventListener("input", function () {
      renderLecturers();
    });
  }

  if (openLecturerFilterSheetButton) {
    openLecturerFilterSheetButton.addEventListener("click", function () {
      openLecturerFilterSheet();
    });
  }

  if (closeLecturerFilterSheetButton) {
    closeLecturerFilterSheetButton.addEventListener("click", function () {
      closeLecturerSheets();
    });
  }

  if (applyLecturerFiltersButton) {
    applyLecturerFiltersButton.addEventListener("click", function () {
      readLecturerDraftFromForm();
      appliedLecturerFilters = cloneLecturerFilters(draftLecturerFilters);
      updateLecturerFilterSummary();
      forceLecturerEmpty = false;
      renderLecturers();
      closeLecturerSheets();
    });
  }

  if (resetLecturerFiltersButton) {
    resetLecturerFiltersButton.addEventListener("click", function () {
      draftLecturerFilters = {
        departments: [],
        courses: []
      };
      writeLecturerDraftToForm();
    });
  }

  if (lecturerSheetBackdrop) {
    lecturerSheetBackdrop.addEventListener("click", function () {
      closeLecturerSheets();
    });
  }

  if (closeLecturerDetailButton) {
    closeLecturerDetailButton.addEventListener("click", function () {
      lecturerDetailSheet.classList.remove("open");
      lecturerSheetBackdrop.classList.remove("open");
    });
  }

  if (toggleLecturerPartialButton) {
    toggleLecturerPartialButton.addEventListener("click", function () {
      forceLecturerPartial = !forceLecturerPartial;
      renderLecturers();
    });
  }

  if (toggleLecturerEmptyButton) {
    toggleLecturerEmptyButton.addEventListener("click", function () {
      forceLecturerEmpty = !forceLecturerEmpty;
      renderLecturers();
    });
  }

  if (contactLecturerButton) {
    contactLecturerButton.addEventListener("click", function () {
      if (!selectedLecturerId) return;
      var lecturer = getLecturerById(selectedLecturerId);
      if (!lecturer) return;
      alert("Kontakt wird vorbereitet: " + lecturer.email);
    });
  }

  updateLecturerFilterSummary();
  renderLecturers();
}

document.addEventListener("DOMContentLoaded", function () {
  setupStundenplan();
  setupMensaplan();
  setupUebungsaufgaben();
  setupDozentenliste();
});
