const BaseCpmponent = require("../common/base.component");

class SpecialistCardComponent extends BaseCpmponent {
  constructor(id) {
    super(`#Specialist_${id}`);
  }

  get name() {
    return this.rootEl.$(".name");
  }

  get education() {
    return this.rootEl.$(".education");
  }
}

module.exports = SpecialistCardComponent;
