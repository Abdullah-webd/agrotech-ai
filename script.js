const chatWindow = document.querySelector("#chatWindow");
const tabs = document.querySelectorAll(".scenario-tabs button");
const composer = document.querySelector("#composer");
const messageInput = document.querySelector("#messageInput");
const sendButton = document.querySelector("#sendButton");
const micButton = document.querySelector("#micButton");
const presence = document.querySelector("#presence");
const contactName = document.querySelector("#contactName");

const waves = [8, 16, 11, 22, 13, 25, 10, 19, 14, 24, 9, 18, 12, 21, 10, 16];

const screens = {
  languages: {
    contact: "Agrotech AI",
    presence: "online",
    input: "Masara ta fara rawaya",
    messages: [
      { type: "date", text: "MULTI-LANGUAGE CHAT" },
      { from: "in", text: "Sannu. Ni Agrotech AI ne. Za ka iya magana da ni da Hausa, English, Igbo, Yoruba, Swahili ko Tiv." },
      { from: "out", text: "Masara ta fara rawaya, kuma kasa ta bushe sosai." },
      { from: "in", text: "Na fahimta. Rawaya a masara na iya zuwa daga karancin ruwa ko nitrogen. Ka turo adireshin gonar ko location din ka." },
      { from: "out", voice: true, duration: "0:12" },
      { from: "in", text: "Na ji voice note din ka. Zan duba yanayin gobe da hoton gonar kafin in ba ka shawara." },
      { from: "out", text: "Ngwa, biko nyere m aka. Akwukwo oka na-acha odo odo." },
      { from: "in", text: "Aghotara m. Biko zitere m ebe ubi gi di, ka m lelee mmiri ozuzo na nsogbu ala." }
    ]
  },
  location: {
    contact: "Agrotech AI",
    presence: "checking farm address",
    input: "My farm is after Mando market, Kaduna",
    messages: [
      { type: "date", text: "LOCATE FARM" },
      { from: "in", text: "Please send your farm address or nearest landmark. If you have GPS, you can share location too." },
      { from: "out", text: "My farm is after Mando market in Kaduna. It is close to the small stream before the maize storage shed." },
      { from: "in", text: "I found the likely field area. Is this your maize farm?" },
      {
        from: "in",
        card: "image",
        title: "Farm image matched",
        detail: "This is the farm area I found from your address. I will save it as Musa's Kaduna maize farm if correct.",
        image: "assets/farm-real.jpg",
        alt: "Maize farm field matched from address"
      },
      { from: "out", text: "Yes, this is my farm. Save it." },
      { from: "in", text: "Saved. Next time you can say 'check my maize farm' and I will use this farm record." }
    ]
  },
  climate: {
    contact: "Agrotech AI",
    presence: "weather update ready",
    input: "How is the weather tomorrow?",
    messages: [
      { type: "date", text: "CLIMATE UPDATE" },
      { from: "out", text: "How is the weather tomorrow on my maize farm?" },
      { from: "in", text: "Tomorrow will be hot around your Kaduna farm. Expected afternoon temperature: 35-37C. Rain chance is low." },
      { from: "in", text: "Do not apply fertilizer tomorrow afternoon. If you need to water the maize, do it early morning before the heat rises." },
      { from: "out", text: "Will rain come this week?" },
      { from: "in", text: "Rain is not likely for the next 5-6 days. Keep soil covered with dry grass or crop residue to reduce moisture loss." },
      { from: "out", text: "Asante. Nikifanya hivyo mahindi yatapona?" },
      { from: "in", text: "Ndiyo, inaweza kusaidia. Lakini kama majani yataendelea kuwa ya njano baada ya kumwagilia, nitapendekeza mbolea ya nitrogen." }
    ]
  },
  recommendations: {
    contact: "Agrotech AI",
    presence: "recommendation ready",
    input: "What input should I buy?",
    messages: [
      { type: "date", text: "RECOMMENDATIONS" },
      { from: "out", text: "I have watered the maize but some leaves are still yellow. What input should I buy?" },
      { from: "in", text: "Based on your farm record and leaf photo, the crop may need nitrogen support. Do not apply it when the soil is dry." },
      {
        from: "in",
        card: "image",
        title: "Recommended input",
        detail: "Urea fertilizer can help nitrogen deficiency. Apply only after moisture improves and follow safe dosage from the dealer label.",
        image: "assets/fertilizer-real.jpg",
        alt: "Recommended urea fertilizer product"
      },
      { from: "out", text: "Can you find where I can buy it near me?" },
      { from: "in", text: "Yes. GreenHarvest Agro Dealer is 2.4 km away and has urea fertilizer in stock. Estimated price is NGN 38,000 per bag." },
      { from: "out", text: "E jowo, send dealer contact." },
      { from: "in", text: "Mo ti fi contact ranse. You can chat with the dealer here on WhatsApp before going." }
    ]
  },
  dealerOrder: {
    contact: "GreenHarvest Dealer",
    presence: "dealer order desk",
    input: "One farmer needs urea",
    messages: [
      { type: "date", text: "DEALER ORDER" },
      { from: "in", text: "New order lead from Agrotech. Farmer: Musa. Crop: maize. Need: urea fertilizer. Distance: 2.4 km." },
      { from: "in", text: "AI note: farmer should apply only after soil moisture improves. Please remind him before sale." },
      {
        from: "in",
        card: "order",
        title: "Order request",
        detail: "1 bag urea fertilizer requested from saved Kaduna farm profile.",
        total: "NGN 38,000",
        distance: "2.4 km"
      },
      { from: "out", text: "Stock available. I can reserve 1 bag till 4 PM." },
      { from: "in", text: "Reservation sent to Musa. If sale is completed, this order will be marked successful." },
      { from: "out", text: "Send farmer my WhatsApp chat." }
    ]
  },
  dealerChat: {
    contact: "Musa Maize Farmer",
    presence: "farmer-dealer chat",
    input: "Can I come by 3 PM?",
    messages: [
      { type: "date", text: "FARMER AND DEALER" },
      { from: "in", text: "Sannu. Agrotech said you have urea fertilizer. Is it available?" },
      { from: "out", text: "Yes Musa, it is available. One bag is NGN 38,000." },
      { from: "in", text: "Can I come by 3 PM?" },
      { from: "out", text: "Yes. I reserved it under your name. Please do not apply it on dry soil." },
      { from: "in", text: "Nagode. I will water the farm first." },
      { from: "out", text: "Good. Come with one yellow leaf sample too, so we can check if pest damage is also present." },
      { from: "in", text: "Okay. I am coming." }
    ]
  }
};

let activeScreen = "languages";
let recordingTimer;

function renderScreen(name) {
  activeScreen = name;
  const screen = screens[name];

  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.screen === name);
  });

  contactName.textContent = screen.contact;
  presence.textContent = screen.presence;
  messageInput.value = screen.input;
  renderComposer(screen.recording);
  renderMessages(screen.messages);
}

function renderMessages(messages) {
  chatWindow.innerHTML = "";

  messages.forEach((message) => {
    if (message.type === "date") {
      chatWindow.insertAdjacentHTML("beforeend", `<div class="date-pill">${message.text}</div>`);
      return;
    }

    if (message.type === "typing") {
      chatWindow.insertAdjacentHTML(
        "beforeend",
        `<div class="message-row in"><div class="bubble typing"><span></span><span></span><span></span></div></div>`
      );
      return;
    }

    chatWindow.insertAdjacentHTML("beforeend", createMessage(message));
  });

  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function createMessage(message) {
  const time = message.from === "out" ? "9:42" : "9:43";
  const tick = message.from === "out" ? `<span class="ticks">vv</span>` : "";
  let content = "";

  if (message.voice) {
    content = createVoiceNote(message.duration);
  } else if (message.card === "image") {
    content = createImageCard(message);
  } else if (message.card === "dealer") {
    content = createDealerCard(message.title, message.detail);
  } else if (message.card === "order") {
    content = createOrderCard(message);
  } else {
    content = `<p>${message.text}</p>`;
  }

  return `
    <div class="message-row ${message.from}">
      <article class="bubble">
        ${content}
        <div class="meta"><span>${time}</span>${tick}</div>
      </article>
    </div>
  `;
}

function createVoiceNote(duration) {
  const bars = waves.map((height) => `<span style="height:${height}px"></span>`).join("");

  return `
    <div class="voice-note">
      <span class="play-control" aria-hidden="true"></span>
      <span class="waveform" aria-hidden="true">${bars}</span>
      <span class="duration">${duration}</span>
    </div>
  `;
}

function createImageCard(message) {
  return `
    <div class="diagnosis-card">
      <img class="card-image" src="${message.image}" alt="${message.alt}">
      <div class="card-body">
        <strong>${message.title}</strong>
        <span>${message.detail}</span>
      </div>
    </div>
  `;
}

function createDealerCard(title, detail) {
  return `
    <div class="dealer-card">
      <div class="dealer-row">
        <span class="dealer-pin" aria-hidden="true"></span>
        <div class="card-body">
          <strong>${title}</strong>
          <span>${detail}</span>
        </div>
      </div>
    </div>
  `;
}

function createOrderCard(message) {
  return `
    <div class="order-card">
      <div class="card-body">
        <strong>${message.title}</strong>
        <span>${message.detail}</span>
      </div>
      <div class="order-line"><span>Estimated price</span><strong>${message.total}</strong></div>
      <div class="order-line"><span>Distance from farmer</span><strong>${message.distance}</strong></div>
    </div>
  `;
}

function renderComposer(isRecording) {
  clearInterval(recordingTimer);
  composer.classList.toggle("recording", Boolean(isRecording));

  const existingPanel = composer.querySelector(".recording-panel");
  if (existingPanel) {
    existingPanel.remove();
  }

  if (!isRecording) {
    return;
  }

  let seconds = 18;
  const panel = document.createElement("div");
  panel.className = "recording-panel";
  panel.innerHTML = `<span class="record-dot"></span><span>Recording 0:${seconds}</span>`;
  composer.prepend(panel);

  recordingTimer = setInterval(() => {
    seconds += 1;
    const label = panel.querySelector("span:last-child");
    label.textContent = `Recording 0:${String(seconds).padStart(2, "0")}`;
  }, 1000);
}

function sendCurrentMessage() {
  const value = messageInput.value.trim();
  if (!value) {
    return;
  }

  const screen = screens[activeScreen];
  screen.messages = screen.messages.filter((message) => message.type !== "typing");
  screen.messages.push({ from: "out", text: value });
  screen.messages.push({ type: "typing" });
  renderMessages(screen.messages);

  setTimeout(() => {
    screen.messages = screen.messages.filter((message) => message.type !== "typing");
    screen.messages.push({
      from: "in",
      text: "Okay, I have received it. I will continue from this conversation."
    });
    renderMessages(screen.messages);
  }, 700);
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => renderScreen(tab.dataset.screen));
});

sendButton.addEventListener("click", sendCurrentMessage);

messageInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    sendCurrentMessage();
  }
});

micButton.addEventListener("click", () => renderScreen("languages"));

renderScreen(activeScreen);
