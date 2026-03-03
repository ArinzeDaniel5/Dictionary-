const searchBtn = document.getElementById("searchBtn");
const wordInput = document.getElementById("wordInput");
const result = document.getElementById("result");

searchBtn.addEventListener("click", searchWord);

function searchWord() {
    const word = wordInput.value.trim();

    if (word === "") {
        result.innerHTML = "<p>Please Enter a word.</p>";
        return;
    }

    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
        .then(response => response.json())
        .then(data => {

            if (data.title === "No Definitions found.") {
                result.innerHTML = "<p>Word not found.</p>";
                return;
            }

            const wordName = data[0].word;
            const partOfSpeech = data[0].meanings[0].partOfSpeech;
            const definition = data[0].meanings[0].definitions[0].definition;
            const example = data[0].meanings[0].definitions[0].example;

            result.innerHTML = `
                <h3>${wordName}</h3>
                <p class="partOfSpeech">${partOfSpeech}</p>
                <p><strong>Definition:</strong> ${definition}</p>
                <p><strong>Example:</strong> ${example ? example : "No example available."}</p>
            `;
        })
        .catch(error => {
            result.innerHTML = "<p>Error fetching data.</p>";
        });
}