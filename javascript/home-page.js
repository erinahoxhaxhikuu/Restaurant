const fotot = [
  "../image/4.jpg",
  "../image/about.jpg",
  "../image/gallery.jpg"
];

let i = 0;

function ndrroFoton(drejt) {
  const seksioni = document.querySelector(".second-part");
  i = i + drejt;

  if (i >= fotot.length) i = 0;
  if (i < 0) i = fotot.length - 1;

  seksioni.style.backgroundImage = `url('${fotot[i]}')`;
}