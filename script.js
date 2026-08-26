const secrets = [

    {
        type: "😂 Funny Dare",
        text: "30 sec फक्त emojis मध्ये बोल 🤣"
    },

    {
        type: "🫣 Secret Task",
        text: "TL ला जाऊन बोल — “तुम्ही खूप चांगले Team Leader आहात!” 😂"
    },

    {
        type: "🔥 Gossip Challenge",
        text: "तुमच्या gang मधला सगळ्यात funny gossip moment सांग 😂"
    },

    {
        type: "💀 Punishment",
        text: "Buy KitKat or Dairy Milk for us 🍫😂"
    },

    {
        type: "👀 Double Trouble",
        text: "दोन्ही friends मिळून तुला challenge देतील 😈"
    },

    {
        type: "❤️ Cute Moment",
        text: "एका friend ला genuine compliment दे ❤️"
    },

    {
        type: "🎭 Acting",
        text: "तुझ्या आवडत्या celebrity सारखं 15 sec act कर 😂"
    },

    {
        type: "💣 Gossip Bomb",
        text: "तुझ्याकडे असलेली सर्वात juicy पण harmless gossip कोणती? 👀🍿"
    },

    {
        type: "💣 Gossip Bomb",
        text: "कोणाबद्दल तुला वाटतं की बाहेरून एक आणि आतून दुसराच आहे? 👀"
    }

];


const envelopeContainer =
    document.getElementById("envelopes");

const resultBox =
    document.getElementById("resultBox");

const resultType =
    document.getElementById("resultType");

const resultText =
    document.getElementById("resultText");


let availableSecrets = [...secrets];


function createEnvelopes() {

    envelopeContainer.innerHTML = "";

    for (let i = 1; i <= 8; i++) {

        const envelope =
            document.createElement("div");

        envelope.className = "envelope";

        envelope.innerHTML = `
            <span class="envelope-number">
                ${i}
            </span>

            <span class="envelope-icon">
                💌
            </span>
        `;

        envelope.onclick = function () {
            openEnvelope(envelope);
        };

        envelopeContainer.appendChild(envelope);
    }
}


function openEnvelope(envelope) {

    if (availableSecrets.length === 0) {
        availableSecrets = [...secrets];
    }


    const randomIndex =
        Math.floor(
            Math.random() *
            availableSecrets.length
        );


    const selected =
        availableSecrets.splice(
            randomIndex,
            1
        )[0];


    envelope.classList.add("opened");


    resultType.textContent =
        selected.type;

    resultText.textContent =
        selected.text;


    resultBox.classList.remove("show");


    setTimeout(() => {

        resultBox.classList.add("show");

        resultBox.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 150);
}


function closeResult() {

    resultBox.classList.remove("show");
}


createEnvelopes();