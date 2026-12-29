// Paste the public booking page address between the quotes to turn on "See open times".
// Leave it empty and visitors only see the request form.
var BOOKING_URL = '';

(function () {
  if (/^https:\/\//.test(BOOKING_URL)) {
    document.getElementById('booking-link').href = BOOKING_URL;
    document.getElementById('live-booking').hidden = false;
  }

  var form = document.getElementById('request');
  var status = document.getElementById('status');
  var day = document.getElementById('day');
  var now = new Date();
  var pad = function (n) { return String(n).padStart(2, '0'); };
  day.min = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    btn.textContent = 'Sending';
    status.className = 'form-status';
    status.textContent = '';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error();
        form.reset();
        status.className = 'form-status ok';
        status.textContent = 'Request sent. Ben will reply to confirm the time.';
      })
      .catch(function () {
        status.className = 'form-status err';
        status.innerHTML = 'Your request didn\u2019t send. Try again, or text <a href="sms:+17044915510">704-491-5510</a>.';
      })
      .finally(function () { btn.disabled = false; btn.textContent = 'Request this time'; });
  });
})();
