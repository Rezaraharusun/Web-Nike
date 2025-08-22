const nextDom = document.getElementById("next");
const prevDom = document.getElementById("prev");
const carouselDom = document.querySelector(".carousel");
const listItemDom = document.querySelector(".carousel .list");
const thumbnailDom = document.querySelector(".carousel .thumbnail");

nextDom.addEventListener('click', () => showSlider("next"));
prevDom.addEventListener('click', () => showSlider("prev"));

const timeRunning = 3000;
const timeAutoNext = 7000;
let runTimeOut;
let runAutoRun = scheduleAutoRun();

function scheduleAutoRun() {
  return setTimeout(() => {
    nextDom.click();
  }, timeAutoNext);
}

function showSlider(direction) {
  const itemSlider = document.querySelectorAll(".carousel .list .item");
  const itemThumbnail = document.querySelectorAll(".carousel .thumbnail .item");

  if (direction === "next") {
    listItemDom.appendChild(itemSlider[0]);
    thumbnailDom.appendChild(itemThumbnail[0]);
    carouselDom.classList.add("next");
  } else {
    const lastItemIndex = itemSlider.length - 1;
    listItemDom.prepend(itemSlider[lastItemIndex]);
    thumbnailDom.prepend(itemThumbnail[lastItemIndex]);
    carouselDom.classList.add("prev");
  }

  resetAnimations();
}

function resetAnimations() {
  clearTimeout(runTimeOut);
  runTimeOut = setTimeout(() => {
    carouselDom.classList.remove("next", "prev");
  }, timeRunning);

  clearTimeout(runAutoRun);
  runAutoRun = scheduleAutoRun();
}
