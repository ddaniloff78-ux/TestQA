const { before, beforeEach } = require("node:test")

// тест на вход в систему
describe ('Вход в систему', () => {
  let testdata;
    before (() => {
        cy.fixture('test_user').then((data) => {
            testdata = data
        });
    });
    beforeEach (() => {
        cy.visit (testdata.baseurl)/web/index.php/auth/login
        // Ожидание загрузки страницы
        cy.wait (5000);
    });
// Тест успешного входа
it ('Успешная авторизация', () => {
    cy.get('[class="oxd-input oxd-input--active"]').type(login);
    cy.get('[class="oxd-input oxd-input--active"]').type(password);
});

});
