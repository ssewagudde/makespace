import {html} from '../types/html';

export const gridJs = () => html`
  <script>
    // Progressive enhancement: filter [data-gridjs] tables with a search box.
    // Without JS the full server-rendered table is still shown.
    document.addEventListener('DOMContentLoaded', function () {
      var tables = document.querySelectorAll('table[data-gridjs]');
      for (var i = 0; i < tables.length; i++) {
        initFilter(tables[i]);
      }
    });

    function initFilter(table) {
      var input = document.createElement('input');
      input.type = 'search';
      input.placeholder = 'Search...';
      input.setAttribute('aria-label', 'Search table');

      var wrapper = document.createElement('div');
      wrapper.className = 'table-filter';
      wrapper.appendChild(input);
      table.parentNode.insertBefore(wrapper, table);

      input.addEventListener('input', function () {
        var q = input.value.toLowerCase();
        var rows = table.tBodies.length
          ? table.tBodies[0].rows
          : table.rows;
        for (var i = 0; i < rows.length; i++) {
          var row = rows[i];
          row.hidden = q === '' ||
            row.textContent.toLowerCase().includes(q);
        }
      });
    }
  </script>
`;
