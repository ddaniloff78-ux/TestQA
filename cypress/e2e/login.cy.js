// тест на вход в систему
describe ('Вход в систему', () => {
  let testdata;
    before (() => {
        cy.fixture('test_user').then((data) => {
            testdata = data
        });
    });
    beforeEach (() => {
        cy.visit(`${testdata.baseurl}/web/index.php/auth/login`);
        cy.get('input[name="username"]').should('be.visible');
    });

    // Тест успешного входа
it (
    'Успешная авторизация', () => {
        cy.get('input[name="username"]')
            .type(testdata.validUser.login);

        cy.get('input[name="password"]')
            .type(testdata.validUser.password);

        cy.get('button[type="submit"]')
            .click();
    });
});
