import "@testing-library/jest-dom";

// Polyfill IntersectionObserver for jsdom tests
if (!("IntersectionObserver" in window)) {
  window.IntersectionObserver = class IntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}
