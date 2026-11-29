var Trip = (function () {
  function pickWithin(list, left, maxItems, travelers) {
    var chosen = [];
    for (var i = 0; i < list.length && chosen.length < maxItems; i += 1) {
      var cost = list[i].cost * travelers;
      if (cost <= left) { chosen.push(list[i]); left -= cost; }
    }
    return { chosen: chosen, left: left };
  }

  function sumCost(list, travelers) {
    var sum = 0;
    for (var i = 0; i < list.length; i += 1) sum += (Number(list[i].cost) || 0) * travelers;
    return sum;
  }

  function toObjs(rows, cat) {
    return rows.map(function (r) {
      return { name_ar: r[0], name: r[1], cost: r[2], rating: r[3], category: cat };
    }).sort(function (a, b) { return b.rating - a.rating; });
  }

  function pickNonConsecutive(pool, dayIndex, seed) {
    if (!pool.length) return null;
    if (pool.length === 1) return pool[0];
    var idx = (dayIndex + seed) % pool.length;
    var prev = ((dayIndex - 1) + seed + pool.length) % pool.length;
    if (dayIndex > 0 && idx === prev) idx = (idx + 1) % pool.length;
    return pool[idx];
  }

  function build(input) {
    var region = REGION_MAP[input.region] || REGION_MAP.riyadh;
    var budget = Math.max(500, Number(input.budget) || 6000);
    var days = Math.min(30, Math.max(1, Number(input.days) || 3));
    var travelers = Math.min(12, Math.max(1, Number(input.travelers) || 2));
    var nights = Math.max(1, days - 1);
    var rooms = Math.ceil(travelers / 2);

    var stays = region.stays.map(function (r) {
      return { name_ar: r[0], name: r[1], nightly: r[2], total: r[2] * nights * rooms };
    }).sort(function (a, b) { return a.nightly - b.nightly; });

    var chosenStay = stays[0];
    for (var s = 0; s < stays.length; s += 1) {
      if (stays[s].total <= budget) { chosenStay = stays[s]; break; }
    }

    var warnings = [];
    var available = budget - chosenStay.total;
    if (available < 0) {
      warnings.push({
        ar: "الإقامة في " + region.ar + " تكلّف نحو " + Masar.formatSAR(chosenStay.total) + " وهو أعلى من الميزانية.",
        en: "Lodging in " + region.name + " costs about " + Masar.formatSAR(chosenStay.total) + ", which is above budget."
      });
      available = 0;
    }

    var restaurants = toObjs(region.restaurants, "restaurant");
    var cafes = toObjs(region.cafes, "cafe");
    var activities = region.areas.map(function (r) {
      return { name_ar: r[0], name: r[1], category: r[2], cost: r[3] };
    });

    var dinner = pickWithin(restaurants, Math.round(available * 0.38), Math.min(days, restaurants.length), travelers);
    var lunch = pickWithin(restaurants.slice(dinner.chosen.length), dinner.left, Math.min(days, restaurants.length), travelers);
    var cafePick = pickWithin(cafes, lunch.left, Math.min(days, cafes.length), travelers);
    var activityPick = pickWithin(activities, Math.round(available * 0.35), Math.max(days, activities.length), travelers);

    var chosenRestaurants = dinner.chosen.concat(lunch.chosen);
    var cafePool = cafePick.chosen.length ? cafePick.chosen : cafes;
    var restPool = chosenRestaurants.length ? chosenRestaurants : restaurants;
    var actPool = activityPick.chosen.length ? activityPick.chosen : activities;

    var foodCost = sumCost(chosenRestaurants.concat(cafePick.chosen), travelers);
    var activityCost = sumCost(activityPick.chosen, travelers);
    var total = chosenStay.total + foodCost + activityCost;

    var m = new Date().getMonth();
    var range = (m >= 4 && m <= 8) ? region.climate.summer : region.climate.winter;
    var condKey = range[1] >= 40 ? "weather.hot" : range[0] <= 6 ? "weather.cold" : "weather.mild";

    var itinerary = [];
    for (var d = 0; d < days; d += 1) {
      var items = [];
      var act = pickNonConsecutive(actPool, d, 0);
      var cafeItem = pickNonConsecutive(cafePool, d, 1);
      var restItem = pickNonConsecutive(restPool, d, 0);

      if (act) items.push({ name: act.name, name_ar: act.name_ar, type: act.category, cost: act.cost });
      if (cafeItem) items.push({ name: cafeItem.name, name_ar: cafeItem.name_ar, type: "cafe", cost: cafeItem.cost });
      if (restItem) items.push({ name: restItem.name, name_ar: restItem.name_ar, type: "restaurant", cost: restItem.cost });

      itinerary.push({
        day: d + 1,
        weather: { min: range[0], max: range[1], condKey: condKey },
        items: items
      });
    }

    return {
      region: region, budget: budget, days: days, travelers: travelers,
      warnings: warnings, itinerary: itinerary,
      cost: { stay: chosenStay.total, food: foodCost, activities: activityCost, buffer: Math.max(0, budget - total), total: total },
      picks: { stays: stays, restaurants: restPool, cafes: cafePool, attractions: actPool }
    };
  }

  return { build: build };
})();