function renderReadingTime(article) {
    // If we weren't provided an article, we don't need to render anything.
    if (!article) {
        return;
    }

    const text = article.textContent;

    // Regular expression: counts the words inside the <article> element
    const wordMatchRegExp = /[^\s]+/g; 

    const words = text.matchAll(wordMatchRegExp);

    // matchAll returns an iterator, convert to array to get word count
    const wordCount = [...words].length;

    const readingTime = Math.round(wordCount / 200);

    const badge = document.createElement("p");

    // Use the same styling as the publish information in an article's header
    badge.classList.add("color-secondary-text", "type--caption"); // adds CSS class names to the element class attribute
    badge.textContent = `⏱️ ${readingTime} min read`;

    // Support for API reference docs
    const heading = article.querySelector("h1");

    // Support for article docs with date
    const date = article.querySelector("time")?.parentNode;
 
    // inserts the reading time node after the element
    (date ?? heading).insertAdjacentElement("afterend", badge); // Nullish coaslescing: returns the <heading> if the <date> is null or undefined and vice versa
}

renderReadingTime(document.querySelector("article"));

// Listens for changes and adds the reading time to new articles
const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        // If a new article was added.
        for (const node of mutation.addedNodes) {
            if (node instanceof Element && node.tagName === 'ARTICLE') {
                // Render the reading time for this particular article.
                renderReadingTime(node);
            }
        }
    }
});

// https://developer.chrome.com/ is a SPA (Single Page Application) so you can
// update the address bar and render new content without reloading. Our content
// script won't be reinjected when this happens, so we need to watch for
// changes to the content.
observer.observe(document.querySelector('devsite-content'), {
  childList: true
});