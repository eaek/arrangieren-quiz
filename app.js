"use strict";

const byId = (id) => document.getElementById(id);
const questionById = new Map(questions.map((question) => [question.id, question]));
const topicKeys = Object.keys(topics);
const selectedTopics = new Set(topicKeys);
const storageKey = "arrangieren-kursquiz-v2:" + location.pathname;
const letters = ["A", "B", "C", "D"];
let session = loadSession();

function element(tag, value, className) {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}

function shuffled(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

function loadSession() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved || !["learn", "test"].includes(saved.mode)) return null;
    const { round, answers, index } = saved;
    if (!Array.isArray(round) || !round.length || !Array.isArray(answers)) return null;
    if (!Number.isInteger(index) || index < 0 || index > round.length) return null;
    if (answers.length !== index &&
        !(saved.mode === "learn" && index < round.length && answers.length === index + 1)) return null;
    const valid = round.every((item) => item && questionById.has(item.id)
      && Array.isArray(item.order) && item.order.length === letters.length
      && new Set(item.order).size === letters.length
      && item.order.every((option) => Number.isInteger(option) && option >= 0 && option < letters.length));
    if (!valid || new Set(round.map((item) => item.id)).size !== round.length) return null;
    if (!answers.every((answer) => Number.isInteger(answer) && answer >= 0 && answer < letters.length)) return null;
    return saved;
  } catch {
    return null;
  }
}

function saveSession() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(session));
  } catch {
    // The current round remains available until this page is closed.
  }
}

function show(name, heading) {
  for (const id of ["home", "quiz", "result"]) byId(id).hidden = id !== name;
  if (heading) {
    window.scrollTo(0, 0);
    byId(heading).focus({ preventScroll: true });
  }
}

function updateHome() {
  const count = questions.filter((question) => selectedTopics.has(question.topic)).length;
  for (const button of byId("topics").children) {
    button.setAttribute("aria-pressed", selectedTopics.has(button.dataset.topic));
  }
  byId("all-topics").setAttribute("aria-pressed", selectedTopics.size === topicKeys.length);
  byId("start").disabled = count === 0;
  byId("start").textContent = count ? `Starten · ${count} Fragen` : "Thema auswählen";
  byId("resume").hidden = !session;
  if (session) {
    byId("resume").textContent = session.index === session.round.length
      ? "Letzte Auswertung ansehen"
      : `Fortsetzen · ${session.answers.length} von ${session.round.length} beantwortet`;
  }
}

function showHome() {
  updateHome();
  show("home", "home-title");
}

function startRound(ids, mode) {
  session = {
    mode,
    round: shuffled(ids).map((id) => ({ id, order: shuffled([0, 1, 2, 3]) })),
    answers: [],
    index: 0,
  };
  saveSession();
  renderRound();
}

function questionMaterial(question) {
  const block = element("div", "", "question-material");
  for (const paragraph of question.context || []) block.append(element("p", paragraph));
  if (question.rhythm) {
    const grid = element("div", "", "rhythm-grid");
    for (const [index, slots] of question.rhythm.entries()) {
      const label = slots.length === 6 ? `Takt ${index + 1}` : "Compás";
      const bar = element("div", "", "rhythm-bar");
      const cells = element("div", "", "rhythm-cells");
      cells.style.setProperty("--cells", slots.length);
      cells.setAttribute("role", "img");
      cells.setAttribute("aria-label", slots.map((hit, position) =>
        `${position + 1} ${hit ? "Schlag" : "Pause"}`).join(", "));
      for (const [position, hit] of slots.entries()) {
        const cell = element("span", "", "rhythm-cell");
        cell.setAttribute("aria-hidden", "true");
        cell.append(
          element("span", hit ? "●" : "–", hit ? "rhythm-hit" : "rhythm-rest"),
          element("span", position + 1),
        );
        cells.append(cell);
      }
      bar.append(element("strong", label), cells);
      grid.append(bar);
    }
    block.append(grid);
  }
  return block;
}

function renderRound() {
  if (session.index === session.round.length) {
    renderResult();
    return;
  }
  const item = session.round[session.index];
  const question = questionById.get(item.id);
  const answer = session.answers[session.index];
  const answered = answer !== undefined;
  byId("mode-label").textContent = session.mode === "learn" ? "Üben" : "Selbsttest";
  byId("position").textContent = `Frage ${session.index + 1} von ${session.round.length}`;
  updateProgress();
  byId("question-topic").textContent = topics[question.topic].title;
  byId("prompt").textContent = question.prompt;
  byId("question-material").replaceChildren(questionMaterial(question));
  byId("feedback").replaceChildren();
  byId("option-list").replaceChildren(...item.order.map((option, position) => {
    const label = element("label", "", "option");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = option;
    input.required = true;
    label.append(input, element("span", `${letters[position]}. ${question.options[option]}`));
    return label;
  }));
  byId("submit").textContent = session.mode === "learn" ? "Antwort prüfen" : "Antwort abgeben";
  byId("submit").disabled = true;
  byId("submit").hidden = false;
  byId("next").hidden = true;
  show("quiz", "prompt");
  if (answered) showFeedback(question, answer, false);
}

function updateProgress() {
  byId("completed").textContent = `${session.answers.length} beantwortet`;
  byId("progress").max = session.round.length;
  byId("progress").value = session.answers.length;
}

function showFeedback(question, answer, focusNext) {
  for (const label of byId("option-list").children) {
    const input = label.firstElementChild;
    const option = Number(input.value);
    input.checked = option === answer;
    input.disabled = true;
    if (option === question.answer) label.classList.add("correct");
    else if (option === answer) label.classList.add("wrong");
  }
  const correct = answer === question.answer;
  byId("feedback").replaceChildren(
    element("p", correct ? "Richtig" : "Richtige Antwort · " + question.options[question.answer], correct ? "status good" : "status bad"),
    element("p", question.explanation),
    element("small", question.source, "source"),
  );
  byId("submit").hidden = true;
  byId("next").hidden = false;
  byId("next").textContent = session.index + 1 === session.round.length ? "Auswertung ansehen" : "Nächste Frage";
  if (focusNext) byId("next").focus();
}

function advance() {
  session.index++;
  saveSession();
  renderRound();
}

function renderResult() {
  const tally = new Map();
  const review = [];
  let correctCount = 0;
  for (const [index, item] of session.round.entries()) {
    const question = questionById.get(item.id);
    const answer = session.answers[index];
    const correct = answer === question.answer;
    const counts = tally.get(question.topic) || { total: 0, correct: 0 };
    counts.total++;
    if (correct) {
      counts.correct++;
      correctCount++;
    }
    tally.set(question.topic, counts);

    const details = element("details", "", "review-item");
    const summary = element("summary", "");
    summary.append(
      element("span", correct ? "Richtig · " : "Falsch · ", correct ? "status good" : "status bad"),
      document.createTextNode(question.prompt),
    );
    const body = element("div", "", "review-body");
    body.append(
      questionMaterial(question),
      element("p", "Deine Antwort · " + question.options[answer]),
      element("p", "Lösung · " + question.options[question.answer]),
      element("p", question.explanation),
      element("small", question.source, "source"),
    );
    details.append(summary, body);
    review.push(details);
  }
  byId("score").textContent = `${correctCount} von ${session.round.length} richtig`;
  byId("breakdown").replaceChildren(...topicKeys.filter((key) => tally.has(key)).map((key) => {
    const li = element("li", "");
    const { correct, total } = tally.get(key);
    li.append(element("span", topics[key].title), element("span", `${correct} von ${total}`));
    return li;
  }));
  byId("review").replaceChildren(...review);
  byId("retry").hidden = correctCount === session.round.length;
  show("result", "result-title");
}

byId("bank-count").textContent = questions.length;
byId("topic-count").textContent = topicKeys.length;

for (const key of topicKeys) {
  const { title, description } = topics[key];
  const count = questions.filter((question) => question.topic === key).length;
  const button = element("button", "", "topic");
  button.type = "button";
  button.dataset.topic = key;
  button.append(element("strong", title), element("small", description), element("span", `${count} Fragen`, "count"));
  button.addEventListener("click", () => {
    if (selectedTopics.size === topicKeys.length) {
      selectedTopics.clear();
      selectedTopics.add(key);
    } else if (selectedTopics.has(key)) {
      selectedTopics.delete(key);
    } else {
      selectedTopics.add(key);
    }
    updateHome();
  });
  byId("topics").append(button);
}

byId("all-topics").addEventListener("click", () => {
  for (const key of topicKeys) selectedTopics.add(key);
  updateHome();
});
byId("start").addEventListener("click", () => {
  const ids = questions.filter((question) => selectedTopics.has(question.topic)).map((question) => question.id);
  const mode = byId("mode").querySelector("input:checked").value;
  if (ids.length) startRound(ids, mode);
});
byId("resume").addEventListener("click", renderRound);
byId("pause").addEventListener("click", showHome);
byId("restart").addEventListener("click", showHome);
byId("option-list").addEventListener("change", () => {
  byId("submit").disabled = false;
});
byId("answer-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = byId("option-list").querySelector("input:checked:not(:disabled)");
  if (!input || session.answers.length !== session.index) return;
  const answer = Number(input.value);
  session.answers.push(answer);
  if (session.mode === "test") {
    advance();
  } else {
    saveSession();
    updateProgress();
    showFeedback(questionById.get(session.round[session.index].id), answer, true);
  }
});
byId("next").addEventListener("click", advance);
byId("retry").addEventListener("click", () => {
  const ids = session.round.filter((item, index) => session.answers[index] !== questionById.get(item.id).answer)
    .map((item) => item.id);
  if (ids.length) startRound(ids, "learn");
});
updateHome();
