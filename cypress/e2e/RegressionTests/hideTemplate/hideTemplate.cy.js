import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import dataUtils from "../../../support/dataUtils.cy";
import { APIKey, APIToken } from "../../../support/constants.cy";

const dataUtil = new dataUtils();

const boardName = "Hide Template Board";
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
    });
  });
});

Given("user opens board for hide template test", () => {
  cy.visit(boardUrl);

  cy.contains(templateName, { timeout: 20000 })
    .should("be.visible");
});

When("user opens template card for hide", () => {
  cy.contains(templateName, { timeout: 20000 })
    .should("be.visible");
});

When("user hides template card from list", () => {
  cy.request({
    method: "PUT",
    url: `https://api.trello.com/1/cards/${cardId}/closed`,
    qs: {
      value: true,
      key: APIKey,
      token: APIToken,
    },
  });

  cy.visit(boardUrl);
  cy.wait(4000);
});

Then("template card should be hidden successfully", () => {
  cy.contains(templateName).should("not.exist");
});

after(() => {
  if (boardId) {
    dataUtil.deleteBoard(boardId);
  }
});