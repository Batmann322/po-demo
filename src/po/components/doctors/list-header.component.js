const BaseCpmponent = require("../common/base.component");

class ListHeaderComponent extends BaseCpmponent {
  constructor() {
    super(".specialization-types");
  }

  get addNewDoctorBtn() {
    return this.rootEl.$("button.e-control");
  }
}

module.exports = ListHeaderComponent;
