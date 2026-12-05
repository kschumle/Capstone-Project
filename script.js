const instructionsButton = document.querySelector("#instructions");
const instructionsDialog = document.querySelector("#instructions-dialog");
const closeInstructionsButton = document.querySelector("#close-instructions");
const startButton = document.querySelector("#start");
const gameImage = document.querySelector("#game-image");
const gamePlaceholder = document.querySelector("#game-placeholder");
const botCommentTarget = document.querySelector("#bot-comment-target");
const image2CommentTarget = document.querySelector("#image2-comment-target");
const image3CommentTarget = document.querySelector("#image3-comment-target");
const congratulationsDialog = document.querySelector("#congratulations-dialog");
const closeCongratulationsButton = document.querySelector("#close-congratulations");
const gameImages = [
    "images/image1.png",
    "images/image2.png",
    "images/image3.png"
];
let remainingImages = [];
let previousImage = null;

if (
    instructionsButton instanceof HTMLButtonElement &&
    instructionsDialog instanceof HTMLDialogElement &&
    closeInstructionsButton instanceof HTMLButtonElement
) {
    instructionsButton.addEventListener("click", () => instructionsDialog.showModal());
    closeInstructionsButton.addEventListener("click", () => instructionsDialog.close());
}

if (
    startButton instanceof HTMLButtonElement &&
    gameImage instanceof HTMLImageElement &&
    gamePlaceholder instanceof HTMLElement &&
    botCommentTarget instanceof HTMLButtonElement &&
    image2CommentTarget instanceof HTMLButtonElement &&
    image3CommentTarget instanceof HTMLButtonElement &&
    congratulationsDialog instanceof HTMLDialogElement &&
    closeCongratulationsButton instanceof HTMLButtonElement
) {
    startButton.addEventListener("click", () => {
        if (remainingImages.length === 0) {
            remainingImages = [...gameImages];
            for (let index = remainingImages.length - 1; index > 0; index--) {
                const randomIndex = Math.floor(Math.random() * (index + 1));
                [remainingImages[index], remainingImages[randomIndex]] =
                    [remainingImages[randomIndex], remainingImages[index]];
            }

            const lastIndex = remainingImages.length - 1;
            if (remainingImages.length > 1 && remainingImages[lastIndex] === previousImage) {
                [remainingImages[0], remainingImages[lastIndex]] =
                    [remainingImages[lastIndex], remainingImages[0]];
            }
        }

        const nextImage = remainingImages.pop();
        if (nextImage === undefined) {
            throw new Error("No game images are available.");
        }

        gameImage.src = nextImage;
        previousImage = nextImage;
        gameImage.hidden = false;
        gamePlaceholder.hidden = true;
        botCommentTarget.hidden = nextImage !== "images/image1.png";
        image2CommentTarget.hidden = nextImage !== "images/image2.png";
        image3CommentTarget.hidden = nextImage !== "images/image3.png";
    });

    botCommentTarget.addEventListener("click", () => congratulationsDialog.showModal());
    image2CommentTarget.addEventListener("click", () => congratulationsDialog.showModal());
    image3CommentTarget.addEventListener("click", () => congratulationsDialog.showModal());
    closeCongratulationsButton.addEventListener("click", () => congratulationsDialog.close());
}