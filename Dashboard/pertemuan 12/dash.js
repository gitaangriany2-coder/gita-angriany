
   const temaTersimpan = localStorage.getItem("tema");
   const htmlElement = document.documentElement;
   const btnToggleTheme = document.getElementById("themeicon");
   btnToggleTheme.addEventListener("click", klilkTema);

   if(temaTersimpan == 'dark') {
        htmlElement.setAttribute("data-bs-theme", "dark");
        btnToggleTheme.classList.remove("fa-moon")
        btnToggleTheme.classList.add("fa-sun")
    
    } else {
        htmlElement.setAttribute("data-bs-theme", "ligth");
         btnToggleTheme.classList.remove("fa-sun")
        btnToggleTheme.classList.add("fa-moon")
       
    }

   function klilkTema() {
    const temaAktif = htmlElement.getAttribute("data-bs-theme");
    if(temaAktif == 'dark') {
        htmlElement.setAttribute("data-bs-theme", "light");
        btnToggleTheme.classList.remove("fa-sun")
        btnToggleTheme.classList.add("fa-moon")
        localStorage.setItem("tema", "light")
    } else {
        htmlElement.setAttribute("data-bs-theme", "dark");
         btnToggleTheme.classList.remove("fa-moon")
        btnToggleTheme.classList.add("fa-sun")
        localStorage.setItem("tema", "dark")
    }
    }

   document.addEventListener("DOMContentLoaded", function () {
  const btnDashboard = document.getElementById("btnDashboard");
  const sidebar = document.getElementById("sidebar");

  if (!btnDashboard || !sidebar) {
    console.warn("Cek ID di HTML:", { btnDashboard, sidebar });
    return;
  }

  btnDashboard.addEventListener("click", function () {
    sidebar.classList.toggle("d-none");
    console.log("Status sidebar d-none:", sidebar.classList.contains("d-none"));
  });
});




