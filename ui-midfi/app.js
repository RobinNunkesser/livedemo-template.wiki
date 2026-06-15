function setupStundenplan() {
  var sheet = document.getElementById("detailSheet");
  var closeButton = document.getElementById("closeDetail");
  var cards = document.querySelectorAll(".course-card");
  var viewButtons = document.querySelectorAll("[data-view]");
  var chips = document.querySelectorAll(".chip");
  var emptyToggle = document.getElementById("toggleEmpty");
  var list = document.getElementById("courseList");
  var emptyState = document.getElementById("emptyState");
  var detailTitle = document.getElementById("detailTitle");
  var detailTime = document.getElementById("detailTime");
  var detailRoom = document.getElementById("detailRoom");
  var detailLecturer = document.getElementById("detailLecturer");
  var detailRhythm = document.getElementById("detailRhythm");

  if (!sheet) return;

  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      detailTitle.textContent = card.dataset.name;
      detailTime.textContent = card.dataset.time;
      detailRoom.textContent = card.dataset.room;
      detailLecturer.textContent = card.dataset.lecturer;
      detailRhythm.textContent = card.dataset.rhythm || "woechentlich";
      sheet.classList.add("open");
    });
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
    });
  });

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chip.classList.toggle("active");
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
}

document.addEventListener("DOMContentLoaded", setupStundenplan);
