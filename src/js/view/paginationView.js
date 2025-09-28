import View from './View.js';
import icons from '../../img/icons.svg';
class PaginationView extends View {
  _parentElement = document.querySelector('.pagination');
  _dataerrorMessage = 'We could not find that recipe. Please try another one!';
  _message = '';
  addHandlerClick(handle) {
    this._parentElement.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn--inline');
      if (!btn) return;
      const gotoPage = +btn.dataset.goto;
      handle(gotoPage);
    });
  }
  _generateMarkup() {
    const curPage = this._data.page;
    const numPages = Math.ceil(
      this._data.results.length / this._data.resultPerPage
    );
    // First page and has other
    if (curPage === 1 && numPages > 1) {
      return this._generateMarkupNextButton(curPage + 1);
    }
    // Last page
    if (curPage === numPages) {
      return this._generateMarkupPrevButton(curPage - 1);
    }
    // other page
    if (curPage > 1 && numPages > 1) {
      return `
      ${this._generateMarkupPrevButton(curPage - 1)}
      ${this._generateMarkupNextButton(curPage + 1)}`;
    }
    // First page and hasn't other
    return '';
  }
  _generateMarkupPrevButton(pageNum) {
    return `
        <button data-goto="${pageNum}" class="btn--inline pagination__btn--prev">
          <svg class="search__icon">
              <use href="${icons}#icon-arrow-left"></use>
          </svg>
          <span>Page ${pageNum}</span>
        </button>
    `;
  }
  _generateMarkupNextButton(pageNum) {
    return `
        <button data-goto="${pageNum}" class="btn--inline pagination__btn--next">
            <span>Page ${pageNum}</span>
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-right"></use>
            </svg>
          </button>
    `;
  }
}
export default new PaginationView();
