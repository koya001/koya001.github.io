// Brain 博客自定义脚本：随机一篇 + 首页分类筛选
(function () {
  // 随机一篇
  var dataEl = document.getElementById('brain-posts-data');
  var posts = [];
  try { posts = JSON.parse(dataEl ? dataEl.textContent : '[]'); } catch (e) { posts = []; }
  document.querySelectorAll('.brain-random').forEach(function (btn) {
    btn.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (!posts.length) return;
      var here = window.location.pathname;
      var pool = posts.filter(function (u) { return u !== here; });
      if (!pool.length) pool = posts;
      window.location.href = pool[Math.floor(Math.random() * pool.length)];
    });
  });

  // 首页分类筛选胶囊
  var filters = document.querySelectorAll('.brain-filter');
  if (!filters.length) return;
  var rows = document.querySelectorAll('.brain-posts .brain-post');
  var empty = document.querySelector('.brain-posts-empty');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.getAttribute('data-filter');
      var visible = 0;
      rows.forEach(function (row) {
        var show = f === 'all' || row.getAttribute('data-category') === f;
        row.hidden = !show;
        if (show) visible++;
      });
      if (empty) empty.hidden = visible !== 0;
    });
  });
})();
