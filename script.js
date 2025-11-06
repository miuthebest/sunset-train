// updated script.js — includes full dialogue from the.txt with branching
const textBox = document.getElementById("text-box");
const dialogue = document.getElementById("dialogue");
const nameBox = document.getElementById("name");
const choices = document.getElementById("choices");

let currentLine = 0;
let currentScene = "intro";

const scenes = {
  intro: [
    { n: "", t: "wanna read a story ?" },
    { c: [
      { text: "yes", next: "scene1" },
      { text: "no", next: "end_no" }
    ]}
  ],

  end_no: [
    { n: "", t: "alright then..." },
    { n: "", t: "The End." }
  ],

  scene1: [
    { n: "Narration", t: "The sun had tilted westward, casting its warm amber light through the glass pane streaked with sweat." },
    { n: "Narration", t: "The whole team lay sprawled across the training floor, gasping for breath, their rhythm merging with the faint cries of late-summer cicadas." },
    { n: "Narration", t: "No one spoke for a while — until the door creaked open." },
    { n: "Sensei", t: "'Well done,' he said, his voice roughened by the long day. 'You've broken even the record from four days ago. Excellent work.'" },
    { n: "Narration", t: "Mizu lifted her head, sweat-damp hair clinging to her shoulders, and smiled faintly." },
    { n: "Mizu", t: "\"It's all thanks to you, Sensei. But... is it really necessary for each of us to train in such different ways?\"" },
    { n: "Sensei", t: "(chuckling) 'Of course. Each of you has your own strengths. Learning to draw them out and balance them— that's far more important than any technique. I believe that if you persevere, one day you'll touch the very summit of the art. I'm certain of it.'" },
    { n: "Narration", t: "The group laughed together, their laughter warm and soft — like dust motes drifting through a golden sunset." },
    { n: "Sensei", t: "'I wonder how Seiun's doing... With the captain down like this, who'll look after you all?'" },
    { n: "Narration", t: "He sighed, then briskly gathered the sweat-soaked towels and practice gear into two baskets. 'Alright, I'll help clean up today. But it's getting late — it's six already. Go home and have dinner before it's too late.'" },
    { n: "Narration", t: "Carrying the baskets, he walked down the corridor, his shadow stretching long across the yellow-tiled floor." },
    { n: "Narration", t: "Mizu and the girls began packing up to leave as well." },

    { n: "Narration", t: "After a few blocks, Tabi turned around and asked," },
    { n: "Tabi", t: "\"Hey, Mizu, how do you get your straight kick so flexible?\"" },
    { n: "Narration", t: "Tabi Wirbel bounced as she spoke, her eyes gleaming like a child's." },
    { n: "Mizu", t: "\"You just shift your hips a little, move your weight-\" Mizu demonstrated, \"-and pivot your base leg like this.\" Her movement was as fluid as the wind." },
    { n: "Sayo", t: "\"Noted.\" (Sayo nodded.)" },
    { n: "Narration", t: "Rin eagerly tried to mimic it — only to collapse on the pavement, clutching her cramping leg." },
    { n: "Mizu", t: "\"Told you so~\" Mizu burst out laughing, and soon the whole group followed, their laughter scattering like ripples of sunlight on water." },
    { n: "Narration", t: "On the way home, Tabi skipped along. \"Mizu, you got any water? I'm dying of thirst hereeee!\"" },
    { n: "Mizu", t: "\"Yeah, but with the way you're hopping around, no wonder you're thirsty. Let me just-\"" },
    { n: "Narration", t: "Mizu stopped mid-sentence." },
    { n: "Mizu", t: "\"Wait... I think I left it back at the training hall.\"" },
    { n: "Tabi", t: "\"Why am I always this unluckyyy!\" Tabi groaned dramatically, flailing like a wilted branch." },

    { c: [
      { text: "Leave it (go home)", next: "ending_home" },
      { text: "Run back (get it)", next: "scene2" }
    ]}
  ],

  scene2: [
    { n: "Mizu", t: "\"You guys go ahead, or you'll be late. I'll run back and grab it.\"" },
    { n: "Friends", t: "\"Be careful, Mizu!\" their voices echoed, fading into the twilight sky." },
    { n: "Narration", t: "When she returned, the hall was already locked. Mizu frowned." },
    { n: "Mizu", t: "\"That's strange...\"" },
    { n: "Narration", t: "Remembering the shortcut Goober once showed her, she followed the fence and slipped through a small gap, just wide enough for her body." },
    { n: "Mizu", t: "\"Now I really look like a thief,\" she whispered with a faint laugh, her voice oddly hollow in the empty yard." },
    { n: "Narration", t: "Inside, the air felt unnaturally still. The night breeze drifted through the cracks, carrying a faintly sweet scent Mizu couldn't place." },
    { n: "Narration", t: "Then came a sound — from the storage room at the far end of the hall — steady, rhythmic, like someone breathing." },

    { c: [
      { text: "Check it", next: "ending_true" },
      { text: "Ignore it (get the bottle then go home)", next: "ending_happy" }
    ]}
  ],

  ending_home: [
    { n: "Narration", t: "They go home. The night wrapped itself around the streets; nothing more happened." },
    { n: "", t: "You reached the Home Ending — The End." }
  ],

  ending_happy: [
    { n: "Narration", t: "She gets the bottle then goes home, smiling at the small absurdity of the night." },
    { n: "", t: "You reached the Happy Ending — The End." }
  ],

  ending_true: [
    { n: "Narration", t: "She slowed her steps. The door was slightly ajar, spilling a cold, sterile light across the floor." },
    { n: "Mizu", t: "\"No one's supposed to go in there, right...?\"" },
    { n: "Narration", t: "As her fingers brushed the handle, a chill traced down her spine. She eased the door open, just to peek — then froze." },
    { n: "Narration", t: "Through the misty air, she saw a figure bent over something glinting under the fluorescent light." },
    { n: "Narration", t: "The soft, wet sound filled the room. A faint smell of sweat lingered." },
    { n: "Mizu", t: "Why... why was Sensei doing that here...?" },
    { n: "", t: "You reached the True Ending — The End." }
  ]
};

// typing & display logic (same behavior – show one line at a time)
function showLine() {
  const scene = scenes[currentScene];
  if (!scene) return;
  const line = scene[currentLine];
  if (!line) return;

  // If this line is a choices container (shouldn't happen here), skip
  if (line.c) return;

  nameBox.textContent = line.n || "";
  dialogue.textContent = "";
  textBox.style.opacity = 1;

  let i = 0;
  const str = line.t || "";
  const speed = 22; // typing speed (ms per char)
  const interval = setInterval(() => {
    dialogue.textContent += str[i] || "";
    i++;
    if (i >= str.length) {
      clearInterval(interval);
    }
  }, speed);
}

function presentChoices(choiceArray) {
  // hide text box and show choices centered overlay
  textBox.style.display = "none";
  choices.style.display = "flex";
  choices.innerHTML = "";
  choiceArray.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice.text;
    btn.classList.add("choice-btn");
    btn.onclick = () => {
      // when chosen, set next scene and reset index
      currentScene = choice.next;
      currentLine = 0;
      choices.style.display = "none";
      textBox.style.display = "block";
      // small fade
      textBox.style.opacity = 0;
      setTimeout(() => {
        textBox.style.opacity = 1;
        showLine();
      }, 200);
    };
    choices.appendChild(btn);
  });
}

function advance() {
  const scene = scenes[currentScene];
  if (!scene) return;
  const line = scene[currentLine];

  // If the current line is a choice container
  if (line && line.c) {
    presentChoices(line.c);
    return;
  }

  // Move to next line
  currentLine++;

  // If next is past scene length -> do nothing (end reached)
  if (currentLine >= scene.length) return;

  const nextLine = scene[currentLine];
  if (nextLine && nextLine.c) {
    // If the next element is choices, present them
    presentChoices(nextLine.c);
    return;
  }

  showLine();
}

// click to advance (but not when choices visible)
document.addEventListener("click", (e) => {
  // if user clicked a button, ignore (buttons handle their own clicks)
  if (e.target.classList && e.target.classList.contains("choice-btn")) return;
  if (choices.style.display === "flex") return;
  const scene = scenes[currentScene];
  if (!scene) return;

  // If currently at start showing first line (we didn't explicitly show it), ensure we don't skip
  // If there is still typing happening, clicking will fast-forward typing; else advance to next
  const line = scene[currentLine];
  if (!line) return;

  // if typing not finished, jump to full text
  // simple check: if dialogue text length less than full line length
  if (dialogue.textContent.length < (line.t || "").length) {
    dialogue.textContent = line.t;
    return;
  }

  advance();
});

// initial display
showLine();
