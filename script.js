const menuButton = document.querySelector(".header__button");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  nav.classList.toggle("is-open");
});

nav.addEventListener("click", () => {
  nav.classList.remove("is-open");
});

const gallery = document.querySelector(".gallery");
const galleryList = document.querySelector(".gallery__list");
const backdrop = document.querySelector(".backdrop");
const backdropImg = document.querySelector(".backdrop__img");

for (let i = 1; i <= 12; i += 1) {
  const img = document.createElement("img");
  img.classList.add("gallery__img");
  img.src = `images/${i}.jpg`;
  img.alt = "Фото ліцею";

  img.addEventListener("load", () => {
    const item = document.createElement("li");
    item.classList.add("gallery__item");
    item.append(img);
    galleryList.append(item);
    gallery.style.display = "block";
  });
}

galleryList.addEventListener("click", (event) => {
  if (event.target.nodeName !== "IMG") {
    return;
  }
  backdropImg.src = event.target.src;
  backdrop.classList.remove("is-hidden");
});

backdrop.addEventListener("click", () => {
  backdrop.classList.add("is-hidden");
});

const heroTitle = document.querySelector(".hero__title");
let clicks = 0;

heroTitle.addEventListener("click", () => {
  clicks += 1;
  if (clicks === 6) {
    heroTitle.textContent = "Ліцей «Расія»";
  }
});
