(function () {
  var state = { region: "riyadh", budget: 6000, days: 3, travelers: 2 };
  var activeDay = 0;
  var plan = null;

  function placeHtml(item) {
    var cost = Number(item.cost) || 0;
    var price = cost > 0 ? "<small>" + Masar.formatSAR(cost) + "</small>" : '<span class="pill">' + Masar.t("badge.free") + "</span>";
    return "<article><div><strong>" + Masar.L(item.name_ar, item.name) + '</strong><p><span class="pill">' +
      Masar.categoryLabel(item.type || item.category) + "</span>" + price + "</p></div></article>";
  }

  function listHtml(title, items, fn) {
    if (!items || !items.length) return "";
    return "<section><h2>" + title + "</h2><ul>" + items.map(function (it) {
      return "<li><span>" + Masar.L(it.name_ar, it.name) + "</span><small>" + fn(it) + "</small></li>";
    }).join("") + "</ul></section>";
  }

  function render() {
    var sel = document.getElementById("region-select");
    if (sel && typeof REGIONS !== "undefined") {
      sel.innerHTML = REGIONS.map(function (r) {
        return '<option value="' + r.id + '"' + (r.id === state.region ? " selected" : "") + ">" + Masar.L(r.ar, r.name) + "</option>";
      }).join("");
    }

    document.getElementById("budget-input").value = Masar.toWesternDigits(state.budget);
    document.getElementById("days-input").value = Masar.toWesternDigits(state.days);
    document.getElementById("travelers-input").value = Masar.toWesternDigits(state.travelers);

    var resultBox = document.getElementById("result");

    if (!plan || !plan.itinerary || !plan.itinerary.length) {
      resultBox.innerHTML = "<p>" + Masar.L("تعذر عرض الخطة حالياً، جرّبي الضغط على تحديث الخطة.", "Unable to display the plan right now. Try clicking Update plan.") + "</p>";
      return;
    }

    var idx = Math.min(activeDay, plan.itinerary.length - 1);
    var day = plan.itinerary[idx];
    var left = Math.max(0, plan.budget - plan.cost.total);

    var stats = [
      [Masar.t("stat.budget"), Masar.formatSAR(plan.budget)],
      [Masar.t("stat.spent"), Masar.formatSAR(plan.cost.total)],
      [Masar.t("stat.left"), Masar.formatSAR(left)]
    ];

    var html = '<img src="' + plan.region.image + '" alt="' + Masar.L(plan.region.ar, plan.region.name) + '">';
    html += "<h1>" + Masar.t("result.title") + " " + Masar.L(plan.region.ar, plan.region.name) + "</h1>";
    html += '<div class="row">' + stats.map(function (s) {
      return "<div><small>" + s[0] + "</small><strong>" + s[1] + "</strong></div>";
    }).join("") + "</div>";

    for (var w = 0; w < plan.warnings.length; w += 1) {
      html += "<blockquote>" + Masar.L(plan.warnings[w].ar, plan.warnings[w].en) + "</blockquote>";
    }

    html += "<section><h2>" + Masar.t("section.itinerary") + '</h2><div class="row">';
    for (var d = 0; d < plan.itinerary.length; d += 1) {
      html += '<button type="button" data-day="' + d + '"' + (d === idx ? ' aria-current="true"' : "") + ">" +
        Masar.t("day.label") + " " + Masar.toWesternDigits(plan.itinerary[d].day) + "</button>";
    }
    html += "</div>";
    html += "<p><small>" + Masar.toWesternDigits(day.weather.min) + "–" + Masar.toWesternDigits(day.weather.max) + "° · " + Masar.t("weather.seasonal") + " · " + Masar.t(day.weather.condKey) + "</small></p>";
    html += '<div class="row">' + day.items.map(placeHtml).join("") + "</div></section>";

    var rows = [
      [Masar.t("cost.stay"), plan.cost.stay],
      [Masar.t("cost.food"), plan.cost.food],
      [Masar.t("cost.activities"), plan.cost.activities],
      [Masar.t("cost.buffer"), plan.cost.buffer],
      ["<strong>" + Masar.t("cost.total") + "</strong>", "<strong>" + Masar.formatSAR(plan.cost.total) + "</strong>"]
    ];
    html += "<section><h2>" + Masar.t("section.cost") + "</h2><table><tbody>" + rows.map(function (r) {
      return "<tr><td>" + r[0] + "</td><td>" + (typeof r[1] === "number" ? Masar.formatSAR(r[1]) : r[1]) + "</td></tr>";
    }).join("") + "</tbody></table></section>";

    var perPerson = function (it) {
      return Number(it.cost) > 0 ? Masar.formatSAR(it.cost) + " " + Masar.t("unit.perPerson") : Masar.t("badge.free");
    };
    html += listHtml(Masar.t("picks.stays"), plan.picks.stays, function (it) {
      return Masar.formatSAR(it.nightly) + " " + Masar.t("unit.perNight") + " · " + Masar.formatSAR(it.total) + " " + Masar.t("unit.total");
    });
    html += listHtml(Masar.t("picks.restaurants"), plan.picks.restaurants, perPerson);
    html += listHtml(Masar.t("picks.cafes"), plan.picks.cafes, perPerson);
    html += listHtml(Masar.t("picks.attractions"), plan.picks.attractions, perPerson);

    resultBox.innerHTML = html;

    var dayBtns = document.querySelectorAll("#result .row > button[data-day]");
    for (var b = 0; b < dayBtns.length; b += 1) {
      dayBtns[b].onclick = function () {
        activeDay = Number(this.getAttribute("data-day"));
        render();
      };
    }
  }

  function buildPlanSafe() {
    try {
      if (typeof Trip !== "undefined" && typeof Trip.build === "function") {
        plan = Trip.build(state);
      } else {
        plan = null;
      }
    } catch (e) {
      plan = null;
    }
  }

  window.onload = function () {
    if (typeof Masar !== "undefined" && typeof Masar.init === "function") {
      Masar.init();
    }
    buildPlanSafe();
    render();
    document.getElementById("rebuild-btn").onclick = function () {
      state.region = document.getElementById("region-select").value || "riyadh";
      state.budget = Number(Masar.toWesternDigits(document.getElementById("budget-input").value)) || 6000;
      state.days = Number(Masar.toWesternDigits(document.getElementById("days-input").value)) || 3;
      state.travelers = Number(Masar.toWesternDigits(document.getElementById("travelers-input").value)) || 2;
      activeDay = 0;
      buildPlanSafe();
      render();
    };
    if (typeof Masar !== "undefined" && typeof Masar.onLangChange === "function") {
      Masar.onLangChange(render);
    }
  };
})();