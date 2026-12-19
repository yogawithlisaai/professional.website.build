/* Wild Roses newsletter signup: shared by the footer form (every page) and the popup
   (most pages). One place to change the provider later: SUBSCRIBE_ENDPOINT below. */
(function () {
  "use strict";

  var SUBSCRIBE_ENDPOINT = "https://classes.yogawithlisarose.com/api/subscribe";
  var SUBSCRIBED_KEY = "wlr_newsletter_subscribed";
  var POPUP_LAST_SHOWN_KEY = "wlr_popup_last_shown";
  var POPUP_SNOOZE_DAYS = 14;
  var POPUP_DELAY_MS = 10000;
  var POPUP_SCROLL_FRACTION = 0.5;

  function storage(action, key, value) {
    try {
      if (action === "get") return window.localStorage.getItem(key);
      if (action === "set") return window.localStorage.setItem(key, value);
    } catch (e) {
      /* Storage unavailable (private mode, disabled, etc). Fail quiet: the form itself
         still works, it just can't remember state between visits. */
      return null;
    }
  }

  function isSubscribed() {
    return storage("get", SUBSCRIBED_KEY) === "1";
  }

  function markSubscribed() {
    storage("set", SUBSCRIBED_KEY, "1");
  }

  function emailLooksValid(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  async function submitEmail(email, honeypot) {
    var res = await fetch(SUBSCRIBE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, company: honeypot }),
    });
    var data = null;
    try {
      data = await res.json();
    } catch (e) {
      /* non-JSON response falls through to the generic error below */
    }
    if (!res.ok || !data || !data.ok) {
      throw new Error((data && data.message) || "Something went wrong. Please try again.");
    }
  }

  function bindNewsletterForm(form) {
    var unit = form.closest(".newsletter-unit") || form;
    var emailInput = form.querySelector('input[type="email"]');
    var honeypotInput = form.querySelector(".newsletter-hp");
    var successEl = unit.querySelector(".js-newsletter-success");
    var errorEl = unit.querySelector(".js-newsletter-error");
    var submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (errorEl) errorEl.hidden = true;

      var email = (emailInput && emailInput.value || "").trim();
      if (!emailLooksValid(email)) {
        if (errorEl) {
          errorEl.textContent = "Please enter a valid email address.";
          errorEl.hidden = false;
        }
        return;
      }

      if (submitBtn) submitBtn.disabled = true;

      submitEmail(email, honeypotInput ? honeypotInput.value : "")
        .then(function () {
          markSubscribed();
          form.reset();
          form.hidden = true;
          if (successEl) successEl.hidden = false;
        })
        .catch(function (err) {
          if (errorEl) {
            errorEl.textContent = err.message || "Something went wrong. Please try again.";
            errorEl.hidden = false;
          }
        })
        .finally(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
    });
  }

  function initForms() {
    var forms = document.querySelectorAll("[data-newsletter-form]");
    for (var i = 0; i < forms.length; i++) bindNewsletterForm(forms[i]);
  }

  /* ---------- Popup ---------- */

  function initPopup() {
    var popup = document.getElementById("newsletter-popup");
    if (!popup) return;
    if (isSubscribed()) return;

    var lastShown = storage("get", POPUP_LAST_SHOWN_KEY);
    if (lastShown) {
      var daysSince = (Date.now() - parseInt(lastShown, 10)) / (1000 * 60 * 60 * 24);
      if (daysSince < POPUP_SNOOZE_DAYS) return;
    }

    var card = popup.querySelector(".newsletter-popup__card");
    var lastFocused = null;
    var shown = false;

    function focusableElements() {
      return card.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
    }

    function trapFocus(e) {
      if (e.key !== "Tab") return;
      var focusable = focusableElements();
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    function onKeydown(e) {
      if (e.key === "Escape") closePopup();
      else trapFocus(e);
    }

    function showPopup() {
      if (shown || isSubscribed()) return;
      shown = true;
      storage("set", POPUP_LAST_SHOWN_KEY, String(Date.now()));
      lastFocused = document.activeElement;
      popup.hidden = false;
      document.body.classList.add("newsletter-popup-open");
      document.addEventListener("keydown", onKeydown);
      var emailInput = card.querySelector('input[type="email"]');
      if (emailInput) emailInput.focus();
    }

    function closePopup() {
      popup.hidden = true;
      document.body.classList.remove("newsletter-popup-open");
      document.removeEventListener("keydown", onKeydown);
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    }

    var closeTriggers = popup.querySelectorAll("[data-newsletter-close]");
    for (var i = 0; i < closeTriggers.length; i++) {
      closeTriggers[i].addEventListener("click", closePopup);
    }

    var timer = window.setTimeout(showPopup, POPUP_DELAY_MS);

    function onScroll() {
      var scrollable = document.documentElement.scrollHeight - window.innerHeight;
      var fraction = scrollable > 0 ? window.scrollY / scrollable : 1;
      if (fraction >= POPUP_SCROLL_FRACTION) {
        window.clearTimeout(timer);
        window.removeEventListener("scroll", onScroll);
        showPopup();
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    // Subscribing through the popup's own form closes it on success, same as the footer form.
    var popupForm = popup.querySelector("[data-newsletter-form]");
    if (popupForm) {
      popupForm.addEventListener("submit", function () {
        window.setTimeout(function () {
          if (isSubscribed()) closePopup();
        }, 0);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initForms();
      initPopup();
    });
  } else {
    initForms();
    initPopup();
  }
})();
