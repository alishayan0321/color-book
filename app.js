/* Draws the colour list from colours.js, and copies a code when it is clicked. */

var toast = document.getElementById("toast");
var html = "";

for (var g = 0; g < groups.length; g++) {
  var label = groups[g][1];
  var count = groups[g][2];
  var list = groups[g][3];

  html += "<div class='group' id='" + groups[g][0] + "'>";
  html += "<div class='group-head'><h2>" + label + "</h2><span class='group-count'>" + count + "</span></div>";

  for (var i = 0; i < list.length; i++) {
    var c = list[i];
    html += "<div class='row' style='--c:" + c[1] + "'>";
    html += "<div class='name'>" + c[0] + "</div>";
    html += "<div class='code' onclick='copyText(this)'>" + c[1] + "</div>";
    html += "<div class='code' onclick='copyText(this)'>" + c[2] + "</div>";
    html += "<div class='code' onclick='copyText(this)'>" + c[3] + "</div>";
    html += "</div>";
  }

  html += "</div>";
}

document.getElementById("list").innerHTML = html;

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
