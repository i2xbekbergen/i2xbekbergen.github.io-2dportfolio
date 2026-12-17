export function displayDialogue(text, onDisplayEnd) {
    const dialogueUI = document.getElementById("textbox-container");
    const dialogue = document.getElementById("dialogue");

    dialogueUI.style.display = "block";

    // Build the whole dialogue once (links, images), then empty its text and type it back in.
    // Links and images stay in place instead of being rebuilt on every letter.
    dialogue.innerHTML = text;
    const steps = []; // text pieces and images, in reading order
    const walker = document.createTreeWalker(dialogue, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.nodeType === Node.TEXT_NODE) {
            steps.push({ node, text: node.textContent });
            node.textContent = "";
        } else if (node.tagName === "IMG") {
            steps.push({ node });
            node.style.visibility = "hidden"; // keeps its space so the box doesn't jump
        }
    }

    let step = 0;
    let charIndex = 0;
    const intervalRef = setInterval(() => {
        const current = steps[step];
        if (!current) {
            clearInterval(intervalRef);
            return;
        }

        if (current.text === undefined) {
            current.node.style.visibility = "";
            step++;
            return;
        }

        charIndex++;
        current.node.textContent = current.text.slice(0, charIndex);
        if (charIndex >= current.text.length) {
            step++;
            charIndex = 0;
        }
    }, 5);

    const closeBtn = document.getElementById("close");

    function onCloseBtnClick() {
        onDisplayEnd();
        dialogueUI.style.display = "none";
        dialogue.innerHTML = "";
        clearInterval(intervalRef);
        closeBtn.removeEventListener("click", onCloseBtnClick);
    }

    closeBtn.addEventListener("click", onCloseBtnClick);

}

export function setCamScale(k) {
    const resizeFactor = k.width() / k.height();
    if (resizeFactor < 1) {
        k.camScale(k.vec2(1));
        return;
    } 
    k.camScale(k.vec2(1.5));
}