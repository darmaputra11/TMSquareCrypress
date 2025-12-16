/**
 * Created by Darma Putra
 * Dashboard Page Object
 */

class Dashboard {
    availableCourtTitle() {
        cy.get('.d-flex > .text-h6').should('contain', 'Ketersediaan Lapangan');
    }
}

export default Dashboard;