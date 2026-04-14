describe("Users API", () => {
  it("должен создавать пользователя", () => {
    // Сначала создаем нового пользователя
    cy.apiCreateUser().then((createResponse) => {
      // Проверяем, что пользователь создался успешно
      expect(createResponse.status).to.eq(200);
      expect(createResponse.body.firstName).to.not.eq("");
      expect(createResponse.body.surName).to.not.eq("");
      expect(createResponse.body.id).to.exist;

      // Потом отдельно проверяем, что этого пользователя можно получить по id
      cy.apiGetUser(createResponse.body.id).then((getResponse) => {
        expect(getResponse.status).to.eq(200);
        expect(getResponse.body.id).to.eq(createResponse.body.id);
        expect(getResponse.body.firstName).to.eq(createResponse.body.firstName);
        expect(getResponse.body.surName).to.eq(createResponse.body.surName);
      });

      // В конце удаляем пользователя, чтобы не мешал другим тестам
      cy.apiDeleteUser(createResponse.body.id);
    });
  });

  it("должен изменять пользователя", () => {
    // Сначала создаем пользователя для изменения
    cy.apiCreateUser().then((createResponse) => {
      const userId = createResponse.body.id;
      const newFirstName = "UpdatedName";
      const newSurName = "UpdatedSurname";

      // Отправляем запрос на изменение данных пользователя
      cy.apiUpdateUser(userId, newFirstName, newSurName).then((updateResponse) => {
        expect(updateResponse.status).to.eq(200);
        expect(updateResponse.body.id).to.eq(userId);
        expect(updateResponse.body.firstName).to.eq(newFirstName);
        expect(updateResponse.body.surName).to.eq(newSurName);
      });

      // Проверяем, что данные действительно изменились
      cy.apiGetUser(userId).then((getResponse) => {
        expect(getResponse.status).to.eq(200);
        expect(getResponse.body.id).to.eq(userId);
        expect(getResponse.body.firstName).to.eq(newFirstName);
        expect(getResponse.body.surName).to.eq(newSurName);
      });

      // После проверки удаляем пользователя
      cy.apiDeleteUser(userId);
    });
  });

  it("должен удалять пользователя", () => {
    // Сначала создаем пользователя, которого будем удалять
    cy.apiCreateUser().then((createResponse) => {
      const userId = createResponse.body.id;

      // Удаляем пользователя
      cy.apiDeleteUser(userId).then((deleteResponse) => {
        expect(deleteResponse.status).to.eq(200);
      });

      // Проверяем, что после удаления пользователь больше не находится
      cy.apiGetUser(userId).then((getResponse) => {
        expect(getResponse.status).to.eq(400);
        expect(getResponse.body).to.eq("");
      });
    });
  });
});
