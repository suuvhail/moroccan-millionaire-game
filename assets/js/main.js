// Import CSS, jQuery, question list
import "../css/style.css";
import $ from "jquery";
import questionsList from "./questions";

// Import images, SVG for Vercel
import moneybagSvg from "../img/money-bag.svg";
import timerSvg from "../img/timer.svg";
import audienceImg from "../img/audience.png";
import friendImg from "../img/friend.png";
import fiftyfiftyImg from "../img/50-50.png";

// Import sound clips for Vercel
import mainTheme from "../sound/01-Main-Theme-Cut.mp3";
import fullMainTheme from "../sound/01-Main-Theme-Org.mp3";
import rulesTheme from "../sound/03-Explain-The-Rules-Cut.mp3";
import prizeTheme from "../sound/10-Let's-Play-Prize.mp3";
import questionTheme from "../sound/11-$100-$1,000-Questions.mp3";
import finalAnswerTheme from "../sound/15-$2,000-Final Answer-Cut.mp3";
import correctTheme from "../sound/17-$2,000-Win.mp3";
import wrongTheme from "../sound/16-$2,000-Lose.mp3";
import timeUpTheme from "../sound/72-Time's-Up.mp3";
import askAudienceTheme from "../sound/68-Ask-The-Audience-Cut.mp3";
import phoneAFriendTheme from "../sound/66-Phone-A-Friend-Cut.mp3";
import fiftyFiftyTheme from "../sound/67-50-50-Cut.mp3";

const gameObject = {
  prizeLadder: [
    "100",
    "200",
    "500",
    "1,000",
    "2,000",
    "5,000",
    "10,000",
    "50,000",
    "100,000",
    "1,000,000",
  ],
  options: ["A", "B", "C", "D"],
  time: 25,
  roundTimer: null,
  display: { moneybag: moneybagSvg, timer: timerSvg },
  lifelinesImg: [audienceImg, friendImg, fiftyfiftyImg],
  lifelinesId: ["audience", "friend", "fifty-fifty"],
  friend: [
    "Papa",
    "Maman",
    "Frère",
    "Sœur",
    "Ami",
    "Cousine",
    "Professeur",
    "Voisin",
    "Oncle",
    "Tante",
  ],
  friendResponse: [
    "Je pense que c’est",
    "Je suis presque sûr que c’est",
    "D’après mes connaissances, c’est",
    "Je connais cette réponse, c’est",
    "Je dirais que c’est",
  ],
};

const userProfile = {
  lifelines: [1, 1, 1],
  questionIndex: null,
  currentOptions: ["A", "B", "C", "D"],
  Progress: 0,
  score: null,
};

const $generateHTMLElement = (
  htmlElement,
  numOfDiv,
  attrName,
  attrValue,
  parent,
  appendOrPrepend,
) => {
  for (let i = 1; i <= numOfDiv; i++) {
    const $htmlElement = $(`<${htmlElement}>`).attr(attrName, attrValue);
    $(parent)[appendOrPrepend]($htmlElement);
  }
};

const $disableDiv = (arrayOfButtonsId) => {
  for (const element of arrayOfButtonsId) {
    $(`#${element}`).addClass("disabled-div");
  }
};

const $hideMenuAndQuestionScreen = () => {
  $(".startmenu").hide();
  $(".logo").hide();
  $(".timerbank").remove();
  $(".lifeline").remove();
  $(".qn").remove();
  $(".opt").remove();
};

const $okButtonModal = () => {
  $generateHTMLElement(
    "div",
    1,
    "class",
    "okbutton container",
    ".modal-body",
    "append",
  );
  $generateHTMLElement("div", 1, "class", "ok button", ".okbutton", "append");
  $(".ok")
    .text("OK")
    .on("click", () => {
      $(".modal").css("display", "none");
    });
};

const $yesNoButtonModal = () => {
  $generateHTMLElement(
    "div",
    1,
    "class",
    "yesnobutton container",
    ".modalresponse",
    "append",
  );
  $generateHTMLElement(
    "div",
    2,
    "class",
    "yesno button",
    ".yesnobutton",
    "append",
  );
};

const $clearModal = () => {
  $(".modalheader").text("").removeClass("rainbow");
  $(".modalresponse").text("");
  $("#myChart").remove();
  $(".yesnobutton").remove();
  $(".okbutton").remove();
  $(".modal").off();
};

const $playSound = (theme) => {
  $("#music").attr("src", theme);
  $("#music").get(0).play();
};

const $displayRules = () => {
  $playSound(rulesTheme);
  $(".logo").hide();
  $(".startmenu").hide();

  $generateHTMLElement(
    "div",
    1,
    "class",
    "rules container",
    "#overall-body-container",
    "append",
  );
  $generateHTMLElement("div", 11, "class", "details", ".rules", "append");

  $(".details").eq(0).addClass("header").text("Règles du jeu");
  $(".details")
    .eq(1)
    .addClass("body")
    .text(
      "Ce jeu est une version culturelle marocaine inspirée de Qui veut gagner des millions. Le joueur doit répondre à 10 questions sur le Maroc, sa culture, son histoire, sa gastronomie et ses traditions pour gagner 1,000,000 DH.",
    );

  $(".details").eq(2).addClass("timers-container");
  $generateHTMLElement(
    "div",
    1,
    "class",
    "timer-container",
    ".timers-container",
    "append",
  );
  $generateHTMLElement(
    "div",
    1,
    "class",
    "timersvgicon",
    ".timer-container",
    "append",
  );
  $generateHTMLElement(
    "img",
    1,
    "class",
    "timersvgimg",
    ".timersvgicon",
    "append",
  );
  $generateHTMLElement(
    "div",
    1,
    "class",
    "timersvglabel",
    ".timersvgicon",
    "append",
  );
  $generateHTMLElement(
    "div",
    1,
    "class",
    "timerexplainer body",
    ".timer-container",
    "append",
  );

  $(".timersvgimg").attr("src", gameObject.display.timer);
  $(".timersvglabel").text("Chronomètre");
  $(".timerexplainer").text(
    "Chaque question doit être répondue en 25 secondes.",
  );

  $(".details").eq(3).addClass("header").text("Paliers de sécurité");
  $(".details")
    .eq(4)
    .addClass("body")
    .text(
      "Il y a deux paliers de sécurité : Q4 - 1,000 DH et Q7 - 10,000 DH. Si le joueur donne une mauvaise réponse après avoir atteint un palier, il garde le montant du dernier palier atteint.",
    );

  $(".details").eq(5).addClass("walkaways-container");
  $generateHTMLElement(
    "div",
    1,
    "class",
    "walkaway-container",
    ".walkaways-container",
    "append",
  );
  $generateHTMLElement(
    "div",
    1,
    "class",
    "walkawaysvgicon",
    ".walkaway-container",
    "append",
  );
  $generateHTMLElement(
    "img",
    1,
    "class",
    "walkawaysvgimg",
    ".walkawaysvgicon",
    "append",
  );
  $generateHTMLElement(
    "div",
    1,
    "class",
    "walkawaysvglabel",
    ".walkawaysvgicon",
    "append",
  );
  $generateHTMLElement(
    "div",
    1,
    "class",
    "walkawayexplainer body",
    ".walkaway-container",
    "append",
  );

  $(".walkawaysvgimg").attr("src", gameObject.display.moneybag);
  $(".walkawaysvglabel").text("Gains");
  $(".walkawayexplainer").text(
    "Le joueur peut aussi choisir de quitter le jeu avec ses gains actuels au lieu de répondre à la question.",
  );

  $(".details").eq(6).addClass("header").text("Jokers");
  $(".details")
    .eq(7)
    .addClass("body")
    .text(
      "Le joueur dispose de trois jokers utilisables une seule fois pendant la partie.",
    );

  $(".details").eq(8).addClass("lifelines-container");
  $generateHTMLElement(
    "div",
    3,
    "class",
    "lifeline-container",
    ".lifelines-container",
    "append",
  );
  $generateHTMLElement(
    "div",
    1,
    "class",
    "lifelineicon",
    ".lifeline-container",
    "append",
  );
  $generateHTMLElement("img", 1, "class", "iconimg", ".lifelineicon", "append");
  $generateHTMLElement(
    "div",
    1,
    "class",
    "iconlabel",
    ".lifelineicon",
    "append",
  );
  $generateHTMLElement(
    "div",
    1,
    "class",
    "lifelineexplainer body",
    ".lifeline-container",
    "append",
  );

  for (let i = 0; i < gameObject.lifelinesId.length; i++) {
    $(".iconimg").eq(i).attr("src", gameObject.lifelinesImg[i]);
  }

  $(".iconlabel").eq(0).text("Demander au public");
  $(".lifelineexplainer")
    .eq(0)
    .text("Le public propose une réponse sous forme de graphique.");

  $(".iconlabel").eq(1).text("Appeler un ami");
  $(".lifelineexplainer").eq(1).text("Un ami propose une réponse possible.");

  $(".iconlabel").eq(2).text("50:50");
  $(".lifelineexplainer").eq(2).text("Deux mauvaises réponses sont éliminées.");

  $(".details").eq(9).addClass("header").text("Objectif culturel");
  $(".details")
    .eq(10)
    .addClass("body")
    .text(
      "L’objectif est de découvrir le Maroc d’une manière interactive en utilisant les technologies modernes.",
    );

  $generateHTMLElement("div", 1, "class", "back", ".rules", "append");
  $(".back").text("Menu");
  $(".back").on("click", $displayMenu);
};

const $displayMenu = () => {
  $playSound(mainTheme);
  $(".rules").remove();
  $(".scoreboard").remove();
  $(".reset").remove();
  $(".menu-container").remove();

  userProfile.Progress = 0;
  userProfile.score = null;
  userProfile.lifelines = [1, 1, 1];

  $clearModal();
  $(".startmenu").show();
  $(".logo").show();
};

const $displayPrizeLadder = () => {
  $playSound(prizeTheme);
  $("#header").hide();
  $hideMenuAndQuestionScreen();

  $generateHTMLElement(
    "div",
    1,
    "class",
    "ladder container",
    "#overall-footer-container",
    "append",
  );

  $generateHTMLElement(
    "div",
    gameObject.prizeLadder.length,
    "class",
    "prize",
    ".ladder",
    "append",
  );

  for (let i = 0; i < gameObject.prizeLadder.length; i++) {
    let prizeNum = gameObject.prizeLadder.length - 1 - i;
    let prizeQuestionIndex = gameObject.prizeLadder.length - i;

    $(".prize")
      .eq(i)
      .text(`Q${prizeQuestionIndex} - ${gameObject.prizeLadder[prizeNum]} DH`);
  }

  let prizeQuestionIndex =
    gameObject.prizeLadder.length - userProfile.Progress - 1;

  $(".prize")
    .eq(prizeQuestionIndex)
    .addClass("blink")
    .css("background-color", "#FF8326");
};

const $displayQuestion = (index) => {
  $playSound(questionTheme);

  $("#header").show();
  $(".ladder").remove();
  $(".logo").show();

  $generateHTMLElement(
    "div",
    1,
    "class",
    "timerbank container",
    "#overall-body-container",
    "prepend",
  );
  $generateHTMLElement(
    "div",
    2,
    "class",
    "displaytimebank container",
    ".timerbank",
    "append",
  );
  $generateHTMLElement(
    "img",
    1,
    "class",
    "display",
    ".displaytimebank",
    "append",
  );
  $generateHTMLElement("div", 1, "class", "text", ".displaytimebank", "append");

  $generateHTMLElement(
    "div",
    1,
    "class",
    "lifeline container",
    "#overall-body-container",
    "append",
  );
  $generateHTMLElement("img", 3, "class", "lifelineimg", ".lifeline", "append");

  $generateHTMLElement(
    "div",
    1,
    "class",
    "qn container",
    "#overall-footer-container",
    "append",
  );
  $generateHTMLElement("div", 1, "id", "question", ".qn", "append");

  $generateHTMLElement(
    "div",
    2,
    "class",
    "opt container",
    "#overall-footer-container",
    "append",
  );
  $generateHTMLElement("div", 2, "class", "option", ".opt", "append");

  gameObject.time = 25;
  gameObject.roundTimer = setInterval($timer, 1000);

  $(".display").eq(0).attr("src", `${gameObject.display.timer}`);
  $(".text").eq(0).text(`${gameObject.time}`);

  if (userProfile.score === null) {
    $(".displaytimebank").eq(1).remove();
  } else {
    $(".display")
      .eq(1)
      .attr("id", "walkAwayDisplay")
      .attr("src", `${gameObject.display.moneybag}`)
      .on("click", $modalWalkAway);

    $(".text")
      .eq(1)
      .attr("id", "walkAwayText")
      .css("color", "#37CD3B")
      .text(`${userProfile.score} DH`)
      .on("click", $modalWalkAway);
  }

  for (let i = 0; i < gameObject.lifelinesId.length; i++) {
    $(".lifelineimg")
      .eq(i)
      .attr("id", gameObject.lifelinesId[i])
      .attr("src", gameObject.lifelinesImg[i]);
  }

  for (let i = 0; i < userProfile.lifelines.length; i++) {
    if (userProfile.lifelines[i] === 0) {
      $(".lifelineimg").eq(i).addClass("disabled-div").css("opacity", "0.3");
    }
  }

  $(".lifelineimg").eq(0).on("click", $audienceLifeline);
  $(".lifelineimg").eq(1).on("click", $friendLifeline);
  $(".lifelineimg").eq(2).on("click", $fiftyfiftyLifeline);

  userProfile.currentOptions = gameObject.options;

  userProfile.questionIndex = Math.floor(
    Math.random() * questionsList[index].length,
  );

  $("#question").text(
    `${questionsList[index][userProfile.questionIndex].question}`,
  );

  for (let i = 0; i < gameObject.options.length; i++) {
    let objKey = "option" + gameObject.options[i];

    $(".option").eq(i).attr("id", gameObject.options[i]);
    $(".option")
      .eq(i)
      .text(
        `${gameObject.options[i]}. ${
          questionsList[index][userProfile.questionIndex][objKey]
        }`,
      );
  }

  $(".option").on("click", (event) =>
    $modalFinalAnswer($(event.currentTarget).attr("id")),
  );
};

const $displayScoreboard = () => {
  $playSound(fullMainTheme);
  $hideMenuAndQuestionScreen();

  let wwbmScore = null;

  if (localStorage.getItem("wwbmscore") === null) {
    wwbmScore = [];
  } else {
    wwbmScore = JSON.parse(localStorage.getItem("wwbmscore"));
  }

  if (userProfile.score !== null) {
    wwbmScore.push(gameObject.prizeLadder.indexOf(userProfile.score));
    wwbmScore.sort((a, b) => b - a);

    if (wwbmScore.length > 6) {
      wwbmScore.pop();
    }

    localStorage.setItem("wwbmscore", JSON.stringify(wwbmScore));
  }

  $generateHTMLElement(
    "div",
    1,
    "class",
    "scoreboard container",
    "#overall-footer-container",
    "append",
  );

  if (userProfile.score !== null) {
    $generateHTMLElement(
      "div",
      1,
      "class",
      "currentscore",
      ".scoreboard",
      "append",
    );
    $(".currentscore")
      .css("color", "#37CD3B")
      .text(`Score actuel : ${userProfile.score} DH`);
  }

  $generateHTMLElement(
    "div",
    1,
    "class",
    "scoreheader",
    ".scoreboard",
    "append",
  );

  if (wwbmScore.length === 0) {
    $(".scoreheader").text("Aucun meilleur score");
  } else {
    $(".scoreheader").text("Top 5 meilleurs scores");
  }

  const highScoreExists = wwbmScore.length > 0 ? 1 : 0;
  const wwbmScoreLength = wwbmScore.length > 5 ? 5 : wwbmScore.length;

  $generateHTMLElement(
    "div",
    highScoreExists,
    "class",
    "score-container",
    ".scoreboard",
    "append",
  );
  $generateHTMLElement(
    "div",
    highScoreExists,
    "class",
    "scorerank-container",
    ".score-container",
    "append",
  );
  $generateHTMLElement(
    "div",
    highScoreExists,
    "class",
    "scoredetails-container",
    ".score-container",
    "append",
  );
  $generateHTMLElement(
    "div",
    wwbmScoreLength,
    "class",
    "scorerank",
    ".scorerank-container",
    "append",
  );
  $generateHTMLElement(
    "div",
    wwbmScoreLength,
    "class",
    "scoredetails",
    ".scoredetails-container",
    "append",
  );

  const ranking = ["1er", "2e", "3e", "4e", "5e"];

  for (let i = 0; i < wwbmScoreLength; i++) {
    $(".scorerank").eq(i).text(`${ranking[i]}`);

    if (gameObject.prizeLadder[wwbmScore[i]] === undefined) {
      $(".scoredetails").eq(i).text("0 DH");
    } else {
      $(".scoredetails")
        .eq(i)
        .text(`${gameObject.prizeLadder[wwbmScore[i]]} DH`);
    }
  }

  $generateHTMLElement(
    "div",
    1,
    "class",
    "menu-container",
    ".scoreboard",
    "append",
  );
  $generateHTMLElement(
    "div",
    1,
    "class",
    "button",
    ".menu-container",
    "append",
  );

  $(".button").eq(0).text("Menu");
  $(".button").eq(0).on("click", $displayMenu);
};

const $openGithub = () => {
  window.open("http://www.github.com/jiehaolim", "_blank");
};

const $modalWelcome = () => {
  $(".modal").css("display", "block");
  $clearModal();

  $(".modalheader").text("Bienvenue à Qui veut gagner un million de dirhams !");
  $(".modalresponse").text(
    "Activez le son pour une meilleure expérience de jeu.",
  );

  $okButtonModal();

  $(".modal").on("click", () => {
    $(".modal").css("display", "none");
    $playSound(mainTheme);
  });
};

const $timer = () => {
  if (gameObject.time > 5) {
    $(".text").eq(0).css("color", "#FF8326").text(`${gameObject.time}`);
    gameObject.time--;
  } else if (gameObject.time > -1) {
    $(".text").eq(0).css("color", "red").text(`${gameObject.time}`);
    gameObject.time--;
  } else if (gameObject.time === -1) {
    gameObject.time = -2;
    $modalTimesUp();
  }
};

const $modalTimesUp = () => {
  $playSound(timeUpTheme);

  $(".modal").css("display", "block");
  $clearModal();

  $(".modalheader").text("Temps écoulé !");
  $okButtonModal();

  $(".modal").on("click", () => {
    $(".modal").css("display", "none");
    $revealAnsAndProceed("timesup");
  });
};

const $modalWalkAway = () => {
  $(".modal").css("display", "block");
  $clearModal();

  $(".modalheader").text(`Quitter avec ${userProfile.score} DH ?`);
  $yesNoButtonModal();

  $(".yesno")
    .eq(0)
    .text("Oui")
    .on("click", () => {
      $revealAnsAndProceed("walkaway");
    });

  $(".yesno")
    .eq(1)
    .text("Non")
    .on("click", () => {
      $(".modal").css("display", "none");
    });

  $(".modal").on("click", () => {
    $(".modal").css("display", "none");
  });
};

const $audienceLifeline = () => {
  $("#music2").attr("src", askAudienceTheme);
  $("#music2").get(0).play();

  $(".modal").css("display", "block");
  $clearModal();

  $(".modalheader").text("Public");

  $generateHTMLElement(
    "canvas",
    1,
    "id",
    "myChart",
    ".modalresponse",
    "append",
  );

  const randomNumberArray = [];
  let randomTotal = 0;

  for (let i = 0; i < userProfile.currentOptions.length; i++) {
    let randomindex = Math.random() * userProfile.currentOptions.length;
    randomNumberArray.push(randomindex);
    randomTotal += randomindex;
  }

  const randomPercentage = randomNumberArray.map((element) =>
    Math.round((element / randomTotal) * 100),
  );

  let maxPercent = randomPercentage.reduce((a, b) => Math.max(a, b));

  const chartPercentage = randomPercentage.filter(
    (element) => element !== maxPercent,
  );

  let randomIndex1 = Math.random();

  const correctAnsIndex = userProfile.currentOptions.indexOf(
    questionsList[userProfile.Progress][userProfile.questionIndex].key,
  );

  let randomIndex2 = 0;

  if (randomIndex1 <= 0.1) {
    do {
      randomIndex2 = Math.floor(
        Math.random() * userProfile.currentOptions.length,
      );
    } while (randomIndex2 === correctAnsIndex);

    chartPercentage.splice(randomIndex2, 0, maxPercent);
  } else {
    chartPercentage.splice(correctAnsIndex, 0, maxPercent);
  }

  let xValues = userProfile.currentOptions;
  let yValues = chartPercentage;
  let barColors = ["red", "green", "blue", "orange"];

  new Chart("myChart", {
    type: "bar",
    data: {
      labels: xValues,
      datasets: [
        {
          backgroundColor: barColors,
          data: yValues,
        },
      ],
    },
    options: {
      indexAxis: "y",
      plugins: {
        legend: { display: false },
      },
      scales: {
        x: {
          ticks: {
            color: "white",
            beginAtZero: true,
          },
        },
        y: {
          ticks: {
            color: "white",
            beginAtZero: true,
          },
        },
      },
    },
  });

  $okButtonModal();

  $(".modal").on("click", () => {
    $("#music2").get(0).pause();
    $(".modal").css("display", "none");
  });

  $("#audience").css("opacity", "0.3").addClass("disabled-div");
  userProfile.lifelines[0] = 0;
};

const $friendLifeline = () => {
  $("#music2").attr("src", phoneAFriendTheme);
  $("#music2").get(0).play();

  $(".modal").css("display", "block");
  $clearModal();

  let randomIndex = Math.floor(Math.random() * gameObject.friend.length);
  $(".modalheader").text(gameObject.friend[randomIndex]);

  let randomIndex1 = Math.random();
  let friendAnswer = null;

  if (randomIndex1 <= 0.3) {
    const wrongAnswer = userProfile.currentOptions.filter(
      (element) =>
        element !==
        questionsList[userProfile.Progress][userProfile.questionIndex].key,
    );

    let randomIndex2 = Math.floor(Math.random() * wrongAnswer.length);
    friendAnswer = wrongAnswer[randomIndex2];
  } else {
    friendAnswer =
      questionsList[userProfile.Progress][userProfile.questionIndex].key;
  }

  let randomIndex3 = Math.floor(
    Math.random() * gameObject.friendResponse.length,
  );

  $(".modalresponse").text(
    `${gameObject.friendResponse[randomIndex3]} ${friendAnswer}.`,
  );

  $okButtonModal();

  $(".modal").on("click", () => {
    $("#music2").get(0).pause();
    $(".modal").css("display", "none");
  });

  $("#friend").css("opacity", "0.3").addClass("disabled-div");
  userProfile.lifelines[1] = 0;
};

const $fiftyfiftyLifeline = () => {
  $("#music2").attr("src", fiftyFiftyTheme);
  $("#music2").get(0).play();

  const wrongAnswer = userProfile.currentOptions.filter(
    (element) =>
      element !==
      questionsList[userProfile.Progress][userProfile.questionIndex].key,
  );

  const answerToBeEliminated = [];

  while (answerToBeEliminated.length < 2) {
    let randomIndex = Math.floor(Math.random() * wrongAnswer.length);

    if (answerToBeEliminated.indexOf(wrongAnswer[randomIndex]) === -1) {
      answerToBeEliminated.push(wrongAnswer[randomIndex]);
    }
  }

  for (const element of answerToBeEliminated) {
    $(`#${element}`).text("");
  }

  userProfile.currentOptions = userProfile.currentOptions.filter(
    (element) => answerToBeEliminated.includes(element) === false,
  );

  $disableDiv(answerToBeEliminated);

  $("#fifty-fifty").css("opacity", "0.3").addClass("disabled-div");
  userProfile.lifelines[2] = 0;
};

const $modalFinalAnswer = (id) => {
  $(".modal").css("display", "block");
  $clearModal();

  $(".modalheader").text("Réponse finale ?");
  $yesNoButtonModal();

  $(".yesno")
    .eq(0)
    .text("Oui")
    .on("click", () => {
      $revealAnsAndProceed(id);
    });

  $(".yesno")
    .eq(1)
    .text("Non")
    .on("click", () => {
      $(".modal").css("display", "none");
    });

  $(".modal").on("click", () => {
    $(".modal").css("display", "none");
  });
};

const $modalGameOver = () => {
  $(".modal").css("display", "block");
  $clearModal();

  $(".modalheader").text("Fin du jeu");
  $okButtonModal();

  $(".modal").on("click", () => {
    $(".modal").css("display", "none");
    $displayScoreboard();
  });
};

const $modalMillionDollars = () => {
  $playSound(mainTheme);

  $(".modal").css("display", "block");
  $clearModal();

  $(".modalheader")
    .addClass("rainbow")
    .text("Félicitations ! Vous avez gagné 1,000,000 DH !");

  $okButtonModal();

  $(".modal").on("click", () => {
    $(".modal").css("display", "none");
    $displayScoreboard();
  });
};

const $startAndContinueGame = () => {
  $displayPrizeLadder();

  setTimeout(() => {
    $displayQuestion(userProfile.Progress);
  }, 3000);
};

const $revealAnsAndProceed = (id) => {
  clearInterval(gameObject.roundTimer);

  $disableDiv(gameObject.options);
  $disableDiv(gameObject.lifelinesId);
  $disableDiv(["walkAwayDisplay", "walkAwayText"]);

  if (id !== "timesup" && id !== "walkaway") {
    $playSound(finalAnswerTheme);
    $(`#${id}`).css("background-color", "#FF8326");

    setTimeout(() => {
      if (
        id ===
        questionsList[userProfile.Progress][userProfile.questionIndex].key
      ) {
        $playSound(correctTheme);
      } else {
        $playSound(wrongTheme);
      }

      $(
        `#${questionsList[userProfile.Progress][userProfile.questionIndex].key}`,
      ).css("background-color", "#37CD3B");
    }, 5000);

    setTimeout(() => {
      if (
        userProfile.Progress + 1 === gameObject.prizeLadder.length &&
        id ===
          questionsList[userProfile.Progress][userProfile.questionIndex].key
      ) {
        updateRoundScore();
        $modalMillionDollars();
      } else if (
        id ===
        questionsList[userProfile.Progress][userProfile.questionIndex].key
      ) {
        updateRoundScore();
        $startAndContinueGame();
      } else {
        $endGame();
      }
    }, 10000);
  } else {
    setTimeout(() => {
      $playSound(wrongTheme);

      $(
        `#${questionsList[userProfile.Progress][userProfile.questionIndex].key}`,
      ).css("background-color", "#37CD3B");
    }, 2000);

    if (id === "timesup") {
      setTimeout(() => {
        $endGame();
      }, 7000);
    } else if (id === "walkaway") {
      setTimeout(() => {
        $modalGameOver();
      }, 7000);
    }
  }
};

const updateRoundScore = () => {
  userProfile.Progress += 1;
  userProfile.score = gameObject.prizeLadder[userProfile.Progress - 1];
};

const $endGame = () => {
  if (
    gameObject.prizeLadder.indexOf(userProfile.score) >=
    gameObject.prizeLadder.indexOf("10,000")
  ) {
    userProfile.score = "10,000";
  } else if (
    gameObject.prizeLadder.indexOf(userProfile.score) <
      gameObject.prizeLadder.indexOf("10,000") &&
    gameObject.prizeLadder.indexOf(userProfile.score) >=
      gameObject.prizeLadder.indexOf("1,000")
  ) {
    userProfile.score = "1,000";
  } else if (
    gameObject.prizeLadder.indexOf(userProfile.score) <
    gameObject.prizeLadder.indexOf("1,000")
  ) {
    userProfile.score = "0";
  }

  $modalGameOver();
};

$(() => {
  $modalWelcome();
  $(".menu").eq(0).on("click", $startAndContinueGame);
  $(".menu").eq(1).on("click", $displayRules);
  $(".menu").eq(2).on("click", $displayScoreboard);
  $(".menu").eq(3).on("click", $openGithub);
});
