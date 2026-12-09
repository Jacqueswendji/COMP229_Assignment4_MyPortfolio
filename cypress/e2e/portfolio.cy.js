describe('Portfolio browser workflow',()=>{
 it('navigates public pages, registers, signs in and verifies read-only access',()=>{
  cy.visit('/');cy.contains('h1','Jacques');
  for(const path of ['about','projects','education','services','contact']){cy.visit('/'+path);cy.get('h1').should('be.visible');}
  cy.visit('/records/contacts');cy.contains('Sign in required');
  const email=`demo-${Date.now()}@example.com`;const password='DemoTestPassword123!';
  cy.visit('/signup');cy.contains('label','Name').find('input').type('Test User');cy.contains('label','Email').find('input').type(email);cy.contains('label','Password').find('input').type(password,{log:false});cy.contains('button','Create account').click();
  cy.location('pathname').should('eq','/signin');cy.contains('label','Email').find('input').type(email);cy.contains('label','Password').find('input').type(password,{log:false});cy.contains('button','Sign in').click();cy.location('pathname').should('eq','/records/contacts');cy.contains('User — read only');cy.contains('button','Create').should('not.exist');cy.screenshot('authenticated-read-only');cy.contains('button','Sign out').click();cy.contains('Sign in required');
 });
});
