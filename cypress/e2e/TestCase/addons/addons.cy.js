/**
 * Created by Darma Putra
 * Addons Test Cases
 */

import AddonsPage from "../../PageObject/addons";
import { generateAddonName, generateRandomPrice } from "../../../support/utils/random.util";

describe('Addons Test Suite', () => {
  let addonName;
  let addonPrice;

    beforeEach(() => {
      addonName = generateAddonName('Sport Item');
      addonPrice = generateRandomPrice();
      cy.loginViaUI();
      cy.OpenProtectedPage('/add-ons');
});


    it('Verify Addons Page Elements', () => {
        const addonsPage = new AddonsPage();
        addonsPage.verifyTitlePage();
        addonsPage.verifyDescriptionPage();
        addonsPage.verifyCreateAddonsButton();
        addonsPage.verifySearchAddonsField();
        addonsPage.verifySportDropdown();
        addonsPage.verifyStatusDropdown();
        addonsPage.verifyResetFilterButton();
        addonsPage.verifyTitleOnTable();
    });

    it('Select Sport Filter', () => {
      cy.get(':nth-child(3) > .v-input > .v-input__control > .v-field').click();
      cy.contains('.v-list-item', 'Badminton').click();
      cy.get('.v-data-table__tbody > :nth-child(1) > :nth-child(2)').should('contain', 'Badminton');
    });

    it('Empty Data after Sport Filter', () => {
      cy.get(':nth-child(3) > .v-input > .v-input__control > .v-field').click();
      cy.contains('.v-list-item', 'Gym').click();
      cy.get('td')
    })

    it('Add Addons Item', () => {
      const addonsPage = new AddonsPage();
      cy.get('.heading__append > .v-btn').contains('Tambah Add-Ons').click();
      addonsPage.selectImage();
      addonsPage.inputAddonsName(addonName);
      addonsPage.clickActiveSwitch();
      addonsPage.selectSportTypeModal();
      addonsPage.inputPrice(addonPrice);
      addonsPage.inputDescription('Extra shuttlecock for badminton games');
      cy.get('.tm-dialog__footer > .bg-primary').click();
    });


    //Delete First Item
    it.only('Delete Addons Item', () => {
      const addonsPage = new AddonsPage();
      addonsPage.deleteFirstAddon();
    })

});