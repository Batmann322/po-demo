const BaseCpmponent = require("./base.component");

class HeaderComponent extends BaseCpmponent {
  constructor() {
    super(".planner-header");
  }

  get logoutBtn() {
    return this.rootEl.$(".logout-icon-container");
  }
}

module.exports = HeaderComponent;
