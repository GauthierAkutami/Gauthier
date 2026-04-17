const monMenu = () => {
  const hamburger = document.getElementById("hamburger");
  const collapsingMenubtn = document.getElementById("collapsing-menu-btn");
  const collapsingMenu = document.getElementById("collapsing-menu")

  const openCollapsingMenu = () => {
    collapsingMenu.classList.add("collapsing-menu-open")
  }

  const closeCollapsingMenu = () => {
    collapsingMenu.classList.remove("collapsing-menu-open")
  }

  hamburger.addEventListener("click", openCollapsingMenu)
  collapsingMenubtn.addEventListener("click", closeCollapsingMenu)

}

monMenu()