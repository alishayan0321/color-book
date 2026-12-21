/* One job: copy a code when it is clicked. */

var toast = document.getElementById("toast");

function copyText(box) {
  var text = box.innerHTML;
  navigator.clipboard.writeText(text);
  box.className = "code copied";
  toast.innerHTML = "copied " + text;
  toast.className = "toast show";
  setTimeout(function () {
    box.className = "code";
    toast.className = "toast";
  }, 1200);
}
