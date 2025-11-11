const DashboardPage = require("./../po/pages/dashboard.page");
const DoctorsPage = require("./../po/pages/doctors.page");
const dashboardPage = new DashboardPage();
const doctorsPage = new DoctorsPage();

describe("Doctors page", () => {
  beforeEach(async () => {
    await dashboardPage.open();
  });

  it("Check page title", async () => {
    await expect(browser).toHaveTitle(
      "Appointment Planner - Syncfusion Angular Components Showcase App"
    );
  });

  it("Open modal window for adding a new doctor", async () => {
    // click on doctors item in the side menu
    await dashboardPage.sideMenu.item("doctors").click();
    // clic on add new doctor btn
    await doctorsPage.doctorListHeader.addNewDoctorBtn.click();
    // check that a modal window is displayed
    await expect(doctorsPage.addDoctorModal.rootEl).toBeDisplayed();
  });

  it("Add a new doctors", async () => {
    //click on doctors item in the side menu
    await dashboardPage.sideMenu.item("doctors").click();
    // clic on add new doctor btn
    await doctorsPage.doctorListHeader.addNewDoctorBtn.click();
    //wait for visibility of modal window
    await doctorsPage.addDoctorModal.rootEl.waitForDisplayed();

    await $('[name="Name"]').setValue("John Doe");
    await $("#DoctorMobile").setValue("1111111111111");
    await $('[name="Email"]').setValue("test@test.com");
    await $('[name="Education"]').setValue("Basic");
    await $('[name="Designation"]').setValue("Test");

    await $(".e-footer-content button.e-primary").click();

    await expect(doctorsPage.addDoctorModal.rootEl).not.toBeDisplayed();

    await expect($("#Specialist_8").$(".name")).toHaveText("Dr. John Doe");
    await expect($("#Specialist_8").$(".education")).toHaveText("Basic", {
      ignoreCase: true,
    });
  });

  it("Close a modal window for adding a nwe doctor", async () => {
    await dashboardPage.sideMenu.item("doctors").click();
    await doctorsPage.doctorListHeader.addNewDoctorBtn.click();
    await doctorsPage.addDoctorModal.rootEl.waitForDisplayed();
    await $(".new-doctor-dialog .e-dlg-closeicon-btn").click();
    await expect(doctorsPage.addDoctorModal.rootEl).not.toBeDisplayed();
  });
});
