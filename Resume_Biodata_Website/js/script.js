/* ==========================================================================
   Resume & Bio-data Website (Athira)
   Interactive navigation, smooth scrolling, and print functionality (jQuery)
   ========================================================================== */

$(document).ready(function () {
  var $window = $(window);
  var $navToggle = $("#navToggle");
  var $navLinks = $("#navLinks");
  var $backToTop = $("#backToTop");

  // 1. Mobile Navigation Menu Toggle
  $navToggle.on("click", function () {
    var isOpen = $navLinks.toggleClass("is-open").hasClass("is-open");
    $(this).toggleClass("is-open", isOpen).attr("aria-expanded", isOpen ? "true" : "false");
  });

  $navLinks.find("a").on("click", function () {
    if ($window.width() <= 760) {
      $navLinks.removeClass("is-open");
      $navToggle.removeClass("is-open").attr("aria-expanded", "false");
    }
  });

  $(document).on("click", function (event) {
    if (!$(event.target).closest(".navbar").length && $navLinks.hasClass("is-open")) {
      $navLinks.removeClass("is-open");
      $navToggle.removeClass("is-open").attr("aria-expanded", "false");
    }
  });

  // 2. Active Navigation Highlighting
  var currentFile = window.location.pathname.split("/").pop() || "index.html";
  $navLinks.find("a").each(function () {
    var href = $(this).attr("href");
    if (href === currentFile) {
      $(this).addClass("active");
    } else {
      $(this).removeClass("active");
    }
  });

  // 3. Smooth Scrolling for Section Links
  $('.doc-jump a[href^="#"]').on("click", function (event) {
    var targetId = $(this).attr("href");
    var $target = $(targetId);
    if ($target.length) {
      event.preventDefault();
      var headerHeight = $(".site-header").outerHeight() || 66;
      $("html, body").animate(
        { scrollTop: Math.max(0, $target.offset().top - headerHeight - 14) },
        420
      );
    }
  });

  // 4. Back-to-Top Button
  $window.on("scroll", function () {
    if ($window.scrollTop() > 220) {
      $backToTop.fadeIn(180).css("display", "flex");
    } else {
      $backToTop.fadeOut(180);
    }
  });

  $backToTop.on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 400);
  });

  // 5. Print / Save as PDF Button
  $("#printDocBtn").on("click", function () {
    window.print();
  });

  // 6. Dynamic Footer Year
  var yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
