import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import SharedActions from "../pageObjects/shared/Action.cy";
import CreateBoardActions from "../pageObjects/createBorde/Action.cy";
import CreateBoardAssertions from "../pageObjects/createBorde/Assertions.cy";
import dataUtils from "../support/dataUtils.cy";

const sharedAction = new SharedActions();
const createBoardAction = new CreateBoardActions();
const createBoardAssertion = new CreateBoardAssertions();
const dataUtil = new dataUtils();

const boardName = "firstboard";

let boardId;

Given("open Trello Website and login", () => {
  sharedAction.loginToTrelloWebsite();
});

When("click on create button in navbar", () => {
  createBoardAction.clickOnCreateButtonInNavbar();
});

When("choose create board option", () => {
  createBoardAction.chooseBoardOption();
});

When("type a board name", () => {
  createBoardAction.typeBoardTitle(boardName);
});

When("click on create button", () => {
  createBoardAction.clickOnCreateButton();

  cy.url({ timeout: 30000 }).then((url) => {
    const parts = url.split("/");
    boardId = parts[4];
  });
});

Then("The board should be created successfully", () => {
  createBoardAssertion.checkBoardNameIsContain(boardName);
});

after(() => {
  if (boardId) {
    dataUtil.deleteBoard(boardId);
  }
});