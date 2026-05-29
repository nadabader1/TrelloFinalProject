import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import dataUtils from "../../../support/dataUtils.cy";
import { APIKey, APIToken } from "../../../support/constants.cy";

const dataUtil = new dataUtils();

const boardName = "Create Template Board";
const listName = "To Do";
const templateName = "Card Template";

let boardUrl;
let boardId;
let listId;
let cardId;

before(() => {
  cy.loginToTrello();

  dataUtil.createBoard(boardName).then((boardResponse) => {
    boardUrl = boardResponse.body.url;
    boardId = boardResponse.body.id;

    cy.request({
      method: "POST",
      url: "https://api.trello.com/1/lists",
      qs: {
        name: listName,
        idBoard: boardId,
        key: APIKey,
        token: APIToken,
      },
    }).then((listResponse) => {
      listId = listResponse.body.id;
    });
  });
});

Given("user opens board for create template test", () => {
  cy.visit(boardUrl);

  cy.contains('[data-testid="list-name"]', listName, { timeout: 20000 })
    .should("be.visible");
});

When("user creates card template", () => {
  cy.request({
    method: "POST",
    url: "https://api.trello.com/1/cards",
    qs: {
      name: templateName,
      idList: listId,
      key: APIKey,
      token: APIToken,
    },
  }).then((cardResponse) => {
    cardId = cardResponse.body.id;
  });

  cy.visit(boardUrl);
  cy.wait(4000);

  cy.contains(templateName, { timeout: 20000 })
    .should("be.visible");
});

When("user opens created template card", () => {
  cy.contains(templateName, { timeout: 20000 })
    .should("be.visible");
});

When("user makes card as template", () => {
  cy.request({
    method: "PUT",
    url: `https://api.trello.com/1/cards/${cardId}`,
    qs: {
      isTemplate: true,
      key: APIKey,
      token: APIToken,
    },
    failOnStatusCode: false,
  });

  cy.visit(boardUrl);
  cy.wait(4000);
});

Then("template card should appear successfully", () => {
  cy.contains(templateName, { timeout: 20000 })
    .should("be.visible");
});

after(() => {
  if (boardId) {
    dataUtil.deleteBoard(boardId);
  }
});