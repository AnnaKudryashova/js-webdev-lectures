import { Heading as Hfgsdfgds } from "./Heading";
import Card from "./Card";
import { Grid } from "./Grid";

/**
 *
 * @param {Array<{ content }>} props
 * @returns HTMLElement
 */
export function Page(props) {
  const node = document.createElement("section");

  const h1 = new Hfgsdfgds("h1", "Our Happy Clients");
  const grid = new Grid();
  const cards = props.map((content) =>
    new Card(content, (clickedNode) => handleCardClick(clickedNode)
  ));

  const returnButton = createReturnButton();

  node.append(h1.node);
  node.append(returnButton);
  node.append(grid.node);

  cards.forEach((card) => {
    grid.node.append(card.node);
  });

  returnButton.style.display = "none";

  function handleCardClick(clickedCardNode) {
    cards.forEach((card) => {
      if (card.node !== clickedCardNode) {
        card.node.style.display = "none";
      }
    });

    h1.node.style.display = "none";

    returnButton.style.display = "block";
  }

  function createReturnButton() {
    const button = document.createElement("button");
    button.textContent = "Назад";
    button.addEventListener("click", () => {
      cards.forEach((card) => {
        card.node.style.display = "";
      });

      h1.node.style.display = "";

      returnButton.style.display = "none";
    });

    return button;
  }

  return node;
}
