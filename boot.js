(function () {
  var lines = ['OVERWATCH // SECURE TERMINAL v0.1.7', 'TOP SECRET // SI-TK // NOFORN', '> INIT OPEN SATELLITE OPTICS .... OK', '> DECRYPTING ORBITAL ELEMENTS .. OK', '> SYNC OPEN-DATA FEEDS ......... OK', '> UPLINK ESTABLISHED', '', 'NOT FOR OPERATIONAL USE. PUBLIC DATA ONLY.'];
  var boot = document.getElementById('boot'), out = document.getElementById('bootText');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = false; try { seen = sessionStorage.getItem('owSiteBoot') === '1'; } catch (e) {}
  function finish() { boot.classList.add('done'); try { sessionStorage.setItem('owSiteBoot', '1'); } catch (e) {} setTimeout(function () { boot.remove(); }, reduce ? 0 : 600); }
  if (reduce || seen) { boot.remove(); return; }
  var i = 0;
  var iv = setInterval(function () { out.textContent += lines[i++] + '\n'; if (i >= lines.length) { clearInterval(iv); setTimeout(finish, 900); } }, 170);
  document.getElementById('skipBoot').addEventListener('click', function () { clearInterval(iv); finish(); });
  boot.addEventListener('click', function (e) { if (e.target.id !== 'skipBoot') { clearInterval(iv); finish(); } });
})();
