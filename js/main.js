import getMenu from "./app.js";
import { renderMenuCard, renderDetailCard, uiElements, renderNotFountPage,renderLoader } from "./ui.js";
const pathName = window.location.pathname;

document.addEventListener("DOMContentLoaded", async () => {
  const menuData = await getMenu();

  if (pathName === "/index.html") {
    renderLoader();
    setTimeout(() => {
      renderMenuCard(menuData);
    }, 2000);
    uiElements.categoryButtons.forEach((button) => {
      button.addEventListener("click", (button) => {
        const category = button.target.id;
        const filteredData = menuData.filter(
          (item) => item.category === category
        );
        if (category === "all") {
          renderMenuCard(menuData);
        } else {
          renderMenuCard(filteredData);
        }
      });
    });
  } else {
    
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));

    const product = menuData.find((item) => item.id === id);

    if (!product) {
      renderNotFountPage();
    }else{
      renderDetailCard(product);
    }
  }
});
