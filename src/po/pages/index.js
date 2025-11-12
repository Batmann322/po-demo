const DashboardPage = require("./dashboard.page");
const DoctorsPage = require("./doctors.page");

/**
 * @param  name {'dashboard' | 'doctors' }
 * @returns {DashboardPage | DoctorsPage}
 */

function pages(name) {
  const iteams = {
    dashboard: new DashboardPage(),
    doctors: new DoctorsPage(),
  };

  return iteams[name.toLowerCase()];
}

module.exports = {
  DashboardPage,
  DoctorsPage,
  pages,
};
