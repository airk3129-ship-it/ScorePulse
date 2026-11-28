
// SCOREPULSE - Initial scoring engine

window.record = function(type, value) {
  if (!state.started) return;

  if (state.wickets >= 10 ||
      state.legalBalls >= state.limit * 6) {
    $("message").textContent = "Innings completed!";
    return;
  }

  // Save previous state for Undo
  state.history.push({
    runs: state.runs,
    wickets: state.wickets,
    legalBalls: state.legalBalls,
    extras: state.extras
  });

  let legalDelivery = true;

  if (type === "run") {
    state.runs += value;
  }

  else if (type === "wide") {
    state.runs += value;
    state.extras += value;
    legalDelivery = false;
  }

  else if (type === "noball") {
    state.runs += value;
    state.extras += value;
    legalDelivery = false;
  }

  else if (type === "bye" || type === "legbye") {
    state.runs += value;
    state.extras += value;
  }

  else if (type === "wicket") {
    state.wickets++;
  }

  if (legalDelivery) {
    state.legalBalls++;
  }

  render();

  $("message").textContent =
    type === "wicket"
      ? "Wicket recorded!"
      : "Delivery recorded!";
};

window.undo = function() {
  if (!state.history.length) {
    $("message").textContent = "Nothing to undo.";
    return;
  }

  const previous = state.history.pop();

  state.runs = previous.runs;
  state.wickets = previous.wickets;
  state.legalBalls = previous.legalBalls;
  state.extras = previous.extras;

  render();

  $("message").textContent = "Last delivery undone.";
};

console.log("ScorePulse scoring engine loaded!");
