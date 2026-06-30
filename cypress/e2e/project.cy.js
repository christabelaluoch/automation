describe('Mini Project: DemoQA Practice Form', () => {

  beforeEach(() => {
    cy.visit('https://demoqa.com/automation-practice-form');
  });

  it('fills the form, uploads a file, and verifies successful submission', () => {


    
    cy.get('#firstName').type('Bells');
    cy.get('#lastName').type('Otieno');
    cy.get('#userEmail').type('bells@example.com');
    cy.get('#userNumber').type('0712345678');
    cy.get('#currentAddress').type('123 Demo Street, Nairobi');
    cy.get('#state').click();
    cy.contains('NCR').click();
    cy.get('#city').click();
    cy.contains('Delhi').click();
    cy.get('label[for="hobbies-checkbox-1"]').click();   
    cy.get('label[for="hobbies-checkbox-2"]').click();   
    cy.get('label[for="hobbies-checkbox-2"]').click();     
    cy.get('label[for="gender-radio-2"]').click();    
    cy.get('#uploadPicture').selectFile('cypress/fixtures/sample.png');  
    cy.get('#submit').scrollIntoView();
    cy.get('#submit').click();
    cy.get('.modal-content').should('be.visible');
    cy.get('#example-modal-sizes-title-lg').should('contain', 'Thanks for submitting the form'); 
    cy.get('.table-responsive tbody tr').eq(0).should('contain', 'Bells Otieno');                
    cy.get('.table-responsive tbody tr').eq(1).should('contain', 'bells@example.com');            
    cy.get('.table-responsive tbody tr').eq(2).should('contain', 'Female');                        
    cy.contains('.table-responsive tr', 'Picture').should('contain', 'sample.png');                 
    cy.get('.table-responsive tbody tr').eq(6).should('contain', 'Sports');                            
    cy.screenshot();
  });

});
