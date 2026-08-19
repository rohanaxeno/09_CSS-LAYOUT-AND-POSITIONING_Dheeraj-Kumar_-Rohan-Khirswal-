const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
    card.addEventListener("click", () => {
        const firstCard = document.querySelector(".card");

        if (card !== firstCard) {
            firstCard.before(card);
        }

        cards.forEach((item) => {
            item.classList.remove("card--active");
        });

        card.classList.add("card--active");
    });
});
