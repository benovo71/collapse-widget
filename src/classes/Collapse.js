export default class Collapse {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      duration: 300,
      toggle: true,
      ...options,
    };

    this.header = this.element.querySelector(".collapse-header");
    this.body = this.element.querySelector(".collapse-body");
    this.icon = this.element.querySelector(".collapse-icon");

    this.isOpen = false;
    this.isAnimating = false;

    this.toggle = this.toggle.bind(this);
    this.init();
  }

  init() {
    if (!this.header || !this.body) {
      console.error("Collapse: не найдены .collapse-header или .collapse-body");
      return;
    }

    this.body.style.transition = `max-height ${this.options.duration}ms ease-in-out`;
    this.body.style.overflow = "hidden";
    this.contentHeight = this.body.scrollHeight;
    this.body.style.maxHeight = "0px";

    this.header.addEventListener("click", this.toggle);
    this.header.setAttribute("aria-expanded", "false");
  }

  toggle() {
    if (this.isAnimating) return;
    this.isOpen ? this.close() : this.open();

    if (this.options.toggle && this.isOpen) {
      document.querySelectorAll("[data-collapse]").forEach((el) => {
        const collapse = el.__collapse__;
        if (collapse && collapse !== this && collapse.isOpen) {
          collapse.close();
        }
      });
    }
  }

  open() {
    if (this.isOpen || this.isAnimating) return;

    this.isAnimating = true;
    this.isOpen = true;
    this.header.setAttribute("aria-expanded", "true");
    this.element.classList.add("is-open");
    this.icon?.classList.add("rotated");
    this.body.style.maxHeight = `${this.contentHeight}px`;

    setTimeout(() => {
      this.body.style.maxHeight = "none";
      this.isAnimating = false;
    }, this.options.duration);
  }

  close() {
    if (!this.isOpen || this.isAnimating) return;

    this.isAnimating = true;
    this.isOpen = false;
    this.header.setAttribute("aria-expanded", "false");
    this.element.classList.remove("is-open");
    this.icon?.classList.remove("rotated");
    this.body.style.maxHeight = `${this.body.scrollHeight}px`;

    requestAnimationFrame(() => {
      this.body.style.maxHeight = "0px";
    });

    setTimeout(() => {
      this.isAnimating = false;
    }, this.options.duration);
  }

  destroy() {
    this.header?.removeEventListener("click", this.toggle);
    this.element.__collapse__ = null;
  }
}
