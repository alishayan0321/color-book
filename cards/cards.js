/* The loop that prints all 148 cards.

   1. The outer loop runs once per group: Reds, Oranges, ... (9 turns).
   2. The inner loop runs once per colour inside that group (12 turns for Reds).
   3. Every turn adds one card's HTML to a big string called html.
   4. At the very end the string is put on the page in one assignment. */

var list = document.getElementById("list");
var toast = document.getElementById("toast");
var html = "";

for (var g = 0; g < groups.length; g++) {
  var label = groups[g][1];
  var colours = groups[g][2];

  html += "<div class='group'>";
  html += "<div class='grouphead'>" + label + " (" + colours.length + ")</div>";
  html += "<div class='grid'>";

  for (var i = 0; i < colours.length; i++) {
    var name = colours[i][0];
    var hex = colours[i][1];
    var rgb = colours[i][2];
    var hsl = colours[i][3];

    html += `
      <div class="card" style="--c:${hex}">
        <div class="block"></div>
        <div class="body">
          <div class="name">${name}</div>
          <div class="code" onclick="copyText(this)"><div class="k">HEX</div><div class="v">${hex}</div></div>
          <div class="code" onclick="copyText(this)"><div class="k">RGB</div><div class="v">${rgb}</div></div>
          <div class="code" onclick="copyText(this)"><div class="k">HSL</div><div class="v">${hsl}</div></div>
        </div>
      </div>`;
  }

  html += "</div>";
  html += "</div>";
}

list.innerHTML = html;

function copyText(box) {
  var code = box.querySelector(".v").innerHTML;
  navigator.clipboard.writeText(code).then(function () {
    say("copied " + code);
  }, function () {
    say("copy blocked \u2014 select the code and press Ctrl+C");
  });
}

function say(message) {
  toast.innerHTML = message;
  toast.className = "toast show";
  setTimeout(function () {
    toast.className = "toast";
  }, 1400);
}
