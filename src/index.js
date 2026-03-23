import "./index.scss";
import Collapse from "./classes/Collapse.js";

document.addEventListener("DOMContentLoaded", () => {
  const collapses = document.querySelectorAll("[data-collapse]");

  collapses.forEach((element) => {
    element.__collapse__ = new Collapse(element, {
      duration: 300,
      toggle: true,
    });
  });
});
