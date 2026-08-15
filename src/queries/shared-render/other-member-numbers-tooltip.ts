import {html} from '../../types/html';
import {iconCircleQuestion} from '../../templates/icons';

export const otherMemberNumbersTooltip = html`
  <div class="tooltip">
    ${iconCircleQuestion}
    <span class="tooltiptext">
      Users may have multiple member numbers if they have left and then rejoined
    </span>
  </div>
`;
