// =========================================
// 7 cudów prawdziwej motoryzacji - skrypty
// =========================================

// Rozwijanie menu na telefonie
function pokazMenu() {
  var lista = document.getElementById("menu-lista");
  lista.classList.toggle("otwarte");
}

// ---------- Automatyczna galeria (pokaz slajdów) ----------
var numerSlajdu = 0;
var zegar;

function pokazSlajdy() {
  var slajdy = document.getElementsByClassName("slajd");
  var kropki = document.getElementsByClassName("kropka");

  // jeśli na stronie nie ma galerii, to nic nie robimy
  if (slajdy.length == 0) {
    return;
  }

  for (var i = 0; i < slajdy.length; i++) {
    slajdy[i].style.display = "none";
    kropki[i].classList.remove("aktywna");
  }

  numerSlajdu++;
  if (numerSlajdu > slajdy.length) {
    numerSlajdu = 1;
  }

  slajdy[numerSlajdu - 1].style.display = "block";
  kropki[numerSlajdu - 1].classList.add("aktywna");

  // następne zdjęcie za 5 sekund
  zegar = setTimeout(pokazSlajdy, 5000);
}

// klikniecie w kropke pokazuje wybrane zdjecie
function wybierzSlajd(n) {
  clearTimeout(zegar);
  numerSlajdu = n - 1;
  pokazSlajdy();
}

// ---------- Ankieta ----------

// pole "inna marka" jest aktywne tylko gdy wybrano "Inna"
function sprawdzMarke() {
  var marka = document.getElementById("marka").value;
  var innaMarka = document.getElementById("inna-marka");

  if (marka == "inna") {
    innaMarka.disabled = false;
    innaMarka.focus();
  } else {
    innaMarka.disabled = true;
    innaMarka.value = "";
  }
}

function wyslijAnkiete() {
  var imie = document.getElementById("imie").value;
  alert("Dziękujemy, " + imie + "! Twoja odpowiedź została zapisana.");
  return false; // nie przeładowujemy strony
}

// po załadowaniu strony uruchamiamy galerię
window.onload = pokazSlajdy;
