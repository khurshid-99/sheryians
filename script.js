const menu = document.querySelector(".nav_items_menu");
const openBtn = document.querySelector(".menu");
const colseBtn = document.querySelector(".close_btn");

const bootcampBtn = document.querySelector(".bootcamp_header");
const bootcampItem = document.querySelector(".bootcamp_items");
const hendleMenu = () => {
  let a = false;

  openBtn.addEventListener("click", () => {
    if (!a) {
      menu.classList.add("show");
      a = true;
    }
  });

  colseBtn.addEventListener("click", () => {
    if (a) {
      menu.classList.remove("show");
      a = false;
    }
  });
};
hendleMenu();

const hendleBootcamp = () => {
  let a = false;
  bootcampBtn.addEventListener("click", () => {
    if (!a) {
      bootcampItem.style.display = "inline-block";
      bootcampItem.style.maxHeight = "300px";
      bootcampBtn.classList.add("rotate");

      a = true;
    } else if (a) {
      bootcampItem.style.maxHeight = "0px";
      bootcampBtn.classList.remove("rotate");
      a = false;
    }
  });
};

hendleBootcamp();
