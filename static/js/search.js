(function () {
  var input = document.getElementById("site-search-input");
  var list = document.getElementById("site-search-results");
  if (!input || !list) return;

  var indexUrl = input.getAttribute("data-search-url");
  var emptyText = input.getAttribute("data-empty-text") || "No results.";
  var cache = null;
  var loading = false;

  function loadIndex(callback) {
    if (cache) return callback(cache);
    if (loading || !indexUrl) return;
    loading = true;
    fetch(indexUrl)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        cache = Array.isArray(data) ? data : [];
        loading = false;
        callback(cache);
      })
      .catch(function () {
        cache = [];
        loading = false;
        callback(cache);
      });
  }

  function render(matches) {
    list.innerHTML = "";
    if (!matches.length) {
      var empty = document.createElement("li");
      empty.className = "search-empty";
      empty.textContent = emptyText;
      list.appendChild(empty);
      list.hidden = false;
      return;
    }
    matches.slice(0, 8).forEach(function (item) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = item.url;
      a.textContent = item.title;
      li.appendChild(a);
      list.appendChild(li);
    });
    list.hidden = false;
  }

  input.addEventListener("focus", function () {
    loadIndex(function () {});
  });

  input.addEventListener("input", function () {
    var query = input.value.trim().toLowerCase();
    if (query.length < 2) {
      list.hidden = true;
      list.innerHTML = "";
      return;
    }
    loadIndex(function (items) {
      var matches = items.filter(function (item) {
        var haystack = [
          item.title || "",
          item.summary || "",
          (item.tags || []).join(" ")
        ].join(" ").toLowerCase();
        return haystack.indexOf(query) !== -1;
      });
      render(matches);
    });
  });
})();