import View from './View.js';
import previewView from './previewView.js';
class BookmarkView extends View {
  _parentElement = document.querySelector('.bookmarks__list');
  _errorMessage = 'No bookmarks yet. Find a nice recipe and bookmark it :)';
  _message = '';
  _generateMarkup() {
    return this._data.map(previewView._generateMarkup).join('');
  }
  addHandlerRender(handle) {
    window.addEventListener('load', handle);
  }
}
export default new BookmarkView();
