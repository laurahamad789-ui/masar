/* global Masar */
(function () {
  "use strict";

  function render() {
    document.getElementById("wordmark").innerHTML = Masar.L("مسار", "Masar");
    document.getElementById("login-art").alt = Masar.L("خريطة السعودية", "Map of Saudi Arabia");
  }

  function init() {
    Masar.init();

    if (Masar.user()) {
      Masar.goTo("plan", "?user=" + encodeURIComponent(Masar.user()));
      return;
    }

    render();
    Masar.onLangChange(render);

    document.getElementById("login-form").onsubmit = function () {
      var username = document.getElementById("username").value.trim();
      var password = document.getElementById("password").value;
      var error = document.getElementById("login-error");

      if (!username || !password) {
        error.innerHTML = Masar.t("login.error");
        error.hidden = false;
        return false;
      }

      error.hidden = true;
      Masar.goTo("plan", "?user=" + encodeURIComponent(username));
      return false;
    };
  }

  window.onload = init;
})();