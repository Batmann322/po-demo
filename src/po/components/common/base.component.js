class BaseCpmponent {
  constructor(rootSelector) {
    this.rootSelector = rootSelector;
  }
  get rootEl() {
    return $(this.rootSelector);
  }
}

module.exports = BaseCpmponent;
