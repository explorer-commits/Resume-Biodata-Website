/* ==========================================================================
   Personal Resume & Bio-data Website - JavaScript & jQuery Functionality
   Includes:
   1. Dynamic copyright year & Print button (Vanilla JavaScript)
   2. Mobile navigation menu toggle (jQuery)
   3. Smooth scrolling for Resume quick-jump links & Back-to-Top button (jQuery)
   4. Animated skill bars on Resume page (jQuery)
   5. Complete Contact Form validation & submission feedback (JS + jQuery)
   ========================================================================== */

"use strict";

/**
 * Vanilla JavaScript helper: Updates the footer copyright year automatically.
 */
function updateFooterYear() {
    var yearElement = document.getElementById("currentYear");
    if (yearElement) {
        yearElement.textContent = String(new Date().getFullYear());
    }
}

/**
 * Vanilla JavaScript helper: Validates email address format using a standard regex.
 * @param {string} emailValue
 * @returns {boolean}
 */
function validateEmailFormat(emailValue) {
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return emailPattern.test(emailValue);
}

/**
 * Vanilla JavaScript helper: Attaches print functionality to Print buttons
 * on the Resume and Bio-data pages.
 */
function initPrintButtons() {
    var printBtn = document.getElementById("printPageBtn");
    if (printBtn) {
        printBtn.addEventListener("click", function () {
            window.print();
        });
    }
}

// Run basic DOM helpers once document is ready
document.addEventListener("DOMContentLoaded", function () {
    updateFooterYear();
    initPrintButtons();
});

// ================= jQuery Features =================
if (typeof window.jQuery !== "undefined") {
    $(document).ready(function () {

        /* ------------------------------------------------------------------
           FEATURE 1: Responsive Mobile Navigation Toggle (jQuery)
           ------------------------------------------------------------------ */
        var $navToggle = $("#navToggle");
        var $primaryNav = $("#primaryNav");

        $navToggle.on("click", function () {
            var isExpanded = $(this).attr("aria-expanded") === "true";

            $(this).toggleClass("is-active");
            $(this).attr("aria-expanded", String(!isExpanded));
            $primaryNav.stop(true, true).slideToggle(220, function () {
                // Keep CSS class in sync after slide animation
                if ($(this).is(":visible")) {
                    $(this).addClass("open");
                } else {
                    $(this).removeClass("open").removeAttr("style");
                }
            });
        });

        // Close mobile dropdown when a navigation link is clicked
        $(".nav-link").on("click", function () {
            if ($(window).width() <= 768 && $primaryNav.is(":visible")) {
                $navToggle.removeClass("is-active").attr("aria-expanded", "false");
                $primaryNav.slideUp(180, function () {
                    $(this).removeClass("open").removeAttr("style");
                });
            }
        });

        // Reset inline display styles if window is resized back to desktop width
        $(window).on("resize", function () {
            if ($(window).width() > 768) {
                $navToggle.removeClass("is-active").attr("aria-expanded", "false");
                $primaryNav.removeClass("open").removeAttr("style");
            }
        });

        /* ------------------------------------------------------------------
           FEATURE 2: Smooth Scroll to Top & Resume Quick-Jump Links (jQuery)
           ------------------------------------------------------------------ */
        var $scrollTopBtn = $("#scrollTopBtn");

        $scrollTopBtn.on("click", function () {
            $("html, body").animate({ scrollTop: 0 }, 450);
        });

        // Smooth scroll with sticky header offset for Resume section anchor links
        $(".jump-pill").on("click", function (event) {
            var targetId = $(this).attr("href");
            var $targetEl = $(targetId);

            if ($targetEl.length) {
                event.preventDefault();
                var headerHeight = $(".site-header").outerHeight() || 72;
                $("html, body").animate(
                    { scrollTop: $targetEl.offset().top - headerHeight - 16 },
                    450
                );
            }
        });

        /* ------------------------------------------------------------------
           FEATURE 3: Animate Skill Progress Bars on Resume Page (jQuery)
           ------------------------------------------------------------------ */
        var $skillBars = $(".skill-bar-fill");
        if ($skillBars.length) {
            $skillBars.each(function () {
                var targetWidth = $(this).data("width");
                $(this).animate({ width: targetWidth }, 750);
            });
        }

        /* ------------------------------------------------------------------
           FEATURE 4: Contact Form Validation & Character Counter (JS + jQuery)
           ------------------------------------------------------------------ */
        var $contactForm = $("#contactForm");

        if ($contactForm.length) {
            var $fullName = $("#fullName");
            var $email = $("#email");
            var $subject = $("#subject");
            var $message = $("#message");
            var $charCount = $("#charCount");
            var $formStatus = $("#formStatus");

            /**
             * Helper to show or clear a field validation error.
             */
            function setFieldError($input, errorElementId, messageText) {
                var $errorEl = $("#" + errorElementId);
                if (messageText) {
                    $input.removeClass("input-valid").addClass("input-error").attr("aria-invalid", "true");
                    $errorEl.text(messageText);
                    return false;
                } else {
                    $input.removeClass("input-error").addClass("input-valid").attr("aria-invalid", "false");
                    $errorEl.text("");
                    return true;
                }
            }

            /**
             * Validates an individual field by its ID.
             */
            function validateSingleField($field) {
                var id = $field.attr("id");
                var value = $.trim($field.val());

                if (id === "fullName") {
                    if (value.length === 0) {
                        return setFieldError($field, "fullNameError", "Please enter your full name.");
                    }
                    if (value.length < 2) {
                        return setFieldError($field, "fullNameError", "Name must be at least 2 characters long.");
                    }
                    return setFieldError($field, "fullNameError", "");
                }

                if (id === "email") {
                    if (value.length === 0) {
                        return setFieldError($field, "emailError", "Please enter your email address.");
                    }
                    if (!validateEmailFormat(value)) {
                        return setFieldError($field, "emailError", "Please enter a valid email address (e.g., name@example.com).");
                    }
                    return setFieldError($field, "emailError", "");
                }

                if (id === "subject") {
                    if (value.length === 0) {
                        return setFieldError($field, "subjectError", "Please enter a subject for your message.");
                    }
                    if (value.length < 3) {
                        return setFieldError($field, "subjectError", "Subject must be at least 3 characters long.");
                    }
                    return setFieldError($field, "subjectError", "");
                }

                if (id === "message") {
                    if (value.length === 0) {
                        return setFieldError($field, "messageError", "Please write your message.");
                    }
                    if (value.length < 10) {
                        return setFieldError($field, "messageError", "Message must be at least 10 characters long.");
                    }
                    return setFieldError($field, "messageError", "");
                }

                return true;
            }

            // Live character counter on message textarea
            $message.on("input", function () {
                var currentLength = $(this).val().length;
                $charCount.text(currentLength + " / 500");
            });

            // Live validation when user leaves a field or types after an error
            $fullName.add($email).add($subject).add($message).on("blur", function () {
                validateSingleField($(this));
            }).on("input", function () {
                if ($(this).hasClass("input-error")) {
                    validateSingleField($(this));
                }
            });

            // Form Submit Handler
            $contactForm.on("submit", function (event) {
                event.preventDefault(); // Prevent page reload (static frontend demo)

                var isNameValid = validateSingleField($fullName);
                var isEmailValid = validateSingleField($email);
                var isSubjectValid = validateSingleField($subject);
                var isMessageValid = validateSingleField($message);

                if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                    var senderName = $.trim($fullName.val());
                    var senderSubject = $.trim($subject.val());

                    $formStatus
                        .removeClass("error")
                        .addClass("success")
                        .text("Thank you, " + senderName + "! Your message regarding \"" + senderSubject + "\" has been validated successfully.")
                        .prop("hidden", false)
                        .hide()
                        .fadeIn(250);

                    // Reset form fields and validation styling
                    $contactForm[0].reset();
                    $charCount.text("0 / 500");
                    $fullName.add($email).add($subject).add($message)
                        .removeClass("input-valid input-error")
                        .removeAttr("aria-invalid");
                } else {
                    $formStatus
                        .removeClass("success")
                        .addClass("error")
                        .text("Please fix the highlighted errors below before sending your message.")
                        .prop("hidden", false)
                        .hide()
                        .fadeIn(200);

                    // Move focus to the first invalid field for accessibility
                    var $firstError = $contactForm.find(".input-error").first();
                    if ($firstError.length) {
                        $firstError.trigger("focus");
                    }
                }
            });

            // Clear Form Button Handler
            $("#resetFormBtn").on("click", function () {
                $formStatus.prop("hidden", true).removeClass("success error").text("");
                $(".error-message").text("");
                $fullName.add($email).add($subject).add($message)
                    .removeClass("input-valid input-error")
                    .removeAttr("aria-invalid");
                $charCount.text("0 / 500");
            });
        }
    });
}
