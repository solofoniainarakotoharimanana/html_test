function openTab(tabName) {
  const tabLinks = document.querySelectorAll(".tab-links");
  const tabContents = document.querySelectorAll(".tab-contents");

  for (const tabLink of tabLinks) {
    tabLink.classList.remove("active-link");
  }

  for (const tabContent of tabContents) {
    tabContent.classList.remove("active-tab");
    event.currentTarget.classList.add("active-link");
    document.getElementById(tabName).classList.add("active-tab");
    //CHECK JS ==> TEST ELEMENT HAS CLASS OR ATTRIBUTE

    // if (tabContent.classList.contains("active-tab")) {
    //   tabContent.classList.remove('active-tab')
    // }
  }
}
