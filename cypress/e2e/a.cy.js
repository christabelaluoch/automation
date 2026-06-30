describe('Login Page', () => {
  before(() => {
    cy.log('Runs once before all tests — e.g. seed test user');
  });

  beforeEach(() => {
    cy.visit('https://practice.expandtesting.com/login');
  });

  it('logs in with valid credentials', () => {
    cy.get('#username').type('practice');
    cy.get('#password').type('SuperSecretPassword!');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/secure');
  });

  it('shows error with invalid password', () => {
    cy.get('#username').type('practice');
    cy.get('#password').type('wrongpass');
    cy.get('button[type="submit"]').click();
    cy.contains('Your password is invalid!').should('be.visible');
  });

  afterEach(() => {
    cy.clearCookies();
  });

  after(() => {
    cy.log();
cy.screenshot()
  });
});

