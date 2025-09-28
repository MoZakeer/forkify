import { MODAL_CLOSE_SEC } from './config.js';
import * as model from './model.js';
import recipeView from './view/recipeView.js';
import searchView from './view/searchView.js';
import paginationView from './view/paginationView.js';
import resultsView from './view/resultsView.js';
import bookmarkView from './view/bookmarkView.js';
import newRecipeView from './view/newRecipeView.js';
import 'core-js/stable';
import 'regenerator-runtime/runtime';
// https://forkify-api.herokuapp.com/v2

///////////////////////////////////////

const controlRecipes = async function () {
  const recipeId = window.location.hash.slice(1);
  try {
    recipeView.renderSpinner();
    resultsView.update(model.state.search.results);
    await model.loadRecipe(recipeId);
    +bookmarkView.update(model.state.bookmarks);
    recipeView.render(model.state.recipe);
  } catch (err) {
    recipeView.renderError(err.message);
  }
};
const controlSearch = async function () {
  try {
    // 1) render spinner
    resultsView.renderSpinner();
    const query = searchView.getQuery();
    if (!query) return;
    await model.loadSearchResults(query);
    // 2) render initial results
    resultsView.render(model.getSearchResultPage(1));
    // 3) render initial pagination button
    paginationView.render(model.state.search);
  } catch (err) {
    console.error(err);
  }
};
const controlPagination = function (gotoPage) {
  resultsView.render(model.getSearchResultPage(gotoPage));
  paginationView.render(model.state.search);
};
const controlServings = function (newServings) {
  // 1)call
  model.updateRecipeServings(newServings);
  // 2) render
  recipeView.update(model.state.recipe);
};
const controlAddBookmark = function () {
  if (!model.state.recipe.bookmarked) model.addBookmark(model.state.recipe);
  else model.deleteBookmark(model.state.recipe.id);
  bookmarkView.render(model.state.bookmarks);
  recipeView.update(model.state.recipe);
};
const controlBookmarks = function () {
  bookmarkView.render(model.state.bookmarks);
};
const controlNewRecipe = async function (newRecipe) {
  newRecipeView.renderSpinner();
  await model.uploadRecipe(newRecipe);
  newRecipeView.renderMessage();
  window.history.pushState(null,'',`#${model.state.recipe.id}`)
  bookmarkView.render(model.state.bookmarks);
  recipeView.update(model.state.recipe);
  setTimeout(() => {
    newRecipeView.toggleClasses();
  }, MODAL_CLOSE_SEC * 1000);
};
const init = function () {
  newRecipeView.addHandlerUpload(controlNewRecipe);
  bookmarkView.addHandlerRender(controlBookmarks);
  recipeView.addHandlerRender(controlRecipes);
  recipeView.addHandlerServings(controlServings);
  recipeView.addHandlerBookmark(controlAddBookmark);
  searchView.addHandlerSearch(controlSearch);
  paginationView.addHandlerClick(controlPagination);
};

init();
// window.addEventListener('hashchange', controlRecipes);
// window.addEventListener('load', controlRecipes);
