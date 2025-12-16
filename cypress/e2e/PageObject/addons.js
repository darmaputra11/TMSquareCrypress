/**
 * Created by Darma Putra
 * Addons Page Object
 */

class AddonsPage {
  verifyTitlePage() {
    cy.get('.text-h4').should('contain', 'Add-ons');
  }

  verifyDescriptionPage() {
    cy.get('.heading__description')
      .should('contain', 'Atur dan buat Add-ons di setiap cabang olahraga di TM Square');
  }

  verifyCreateAddonsButton() {
    cy.get('.heading__append > .v-btn')
      .should('contain', 'Tambah Add-Ons');
  }

  verifySearchAddonsField() {
    cy.get('.datatable__header .v-field').should('exist');
  }

  verifySportDropdown() {
    cy.get(':nth-child(3) .v-field').should('exist');
  }

  verifyStatusDropdown() {
    cy.get(':nth-child(4) .v-field').should('exist');
  }

  verifyResetFilterButton() {
    cy.get('.datatable__header .v-btn')
      .should('contain', 'Reset Filter');
  }

  verifyTitleOnTable() {
    cy.get(':nth-child(1) > .v-data-table-header__content > span')
    cy.get(':nth-child(2) > .v-data-table-header__content > span')
    cy.get(':nth-child(3) > .v-data-table-header__content > span')
    cy.get(':nth-child(4) > .v-data-table-header__content > span')
    cy.get(':nth-child(5) > .v-data-table-header__content > span')
  }

  inputAddonsName(addonName) {
    cy.get('#input-23').type(addonName);
  }

  clickActiveSwitch() {
    cy.get('.v-selection-control').contains('Aktif').click();
  }
  clickInactiveSwitch() {
    cy.get('.v-selection-control').contains('Aktif').click();
  }
  inputPrice(price) {
  cy.get('.v-row > :nth-child(5)')
    .type(price);
}
  inputDescription(description) {
    cy.get('#input-33').type(description);
  }
  selectImage() {
    cy.get('input[type="file"]')
  .should('exist')
  .selectFile('cypress/fixtures/images/100Kb.jpg', { force: true });
  cy.get('.vue-handler-wrapper__draggable')
  .should('be.visible');
  cy.get('.included > .v-overlay__content > .v-card > :nth-child(4) > .v-card-item__content > .tm-dialog__footer > .bg-primary').click(); 
cy.get('.vue-handler-wrapper__draggable')
  .should('not.exist');
  }
  selectSportTypeModal() {
  // buka dropdown filter olahraga
cy.get('.v-row > :nth-child(4) > .v-input > .v-input__control > .v-field')
  .click();

// pastikan overlay muncul
cy.get('.v-overlay').should('exist');

// pilih sport
cy.contains('.v-list-item', 'Badminton')
  .click();
}

  deleteFirstAddon() {
    cy.get(':nth-child(1) > [style="width: 180px;"] > .datatable__action > :nth-child(2) > .v-btn__content > .ri-delete-bin-line').click();
    cy.get('.tm-dialog__footer > .bg-error').click();
  }
  
  
}

export default AddonsPage;
