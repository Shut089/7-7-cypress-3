Cypress.Commands.add("apiCreateUser", (overrides = {}) => {
  const randomNumber = Math.floor(Math.random() * 10000);
  const user = {
    firstName: `TestName${randomNumber}`,
    surName: `TestSurname${randomNumber}`,
    ...overrides
  };

  return cy.request("POST", "/users", user);
});

Cypress.Commands.add("apiGetUser", (id) => {
  return cy.request({
    method: "GET",
    url: `/users/${id}`,
    failOnStatusCode: false
  });
});

Cypress.Commands.add("apiUpdateUser", (id, firstName, surName) => {
  return cy.request({
    method: "PUT",
    url: `/users/${id}`,
    qs: { firstName, surName }
  });
});

Cypress.Commands.add("apiDeleteUser", (id) => {
  return cy.request({
    method: "DELETE",
    url: `/users/${id}`,
    failOnStatusCode: false
  });
});
