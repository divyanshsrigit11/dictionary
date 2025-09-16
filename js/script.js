async function searchWord() {
  const word = document.getElementById("text").value.trim();
  const detailsDiv = document.getElementById("details");
  const wordTitle = document.getElementById("wordTitle");
  const audioIcon = document.getElementById("audioIcon");

  if (!word) {
    alert("Please enter a word!");
    return;
  }

  detailsDiv.innerHTML = "Loading...";
  wordTitle.textContent = "";
  audioIcon.style.display = "none";

  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    if (!res.ok) throw new Error("Word not found");

    const data = await res.json();
    const entry = data[0];

    wordTitle.textContent = entry.word;

    let meanings = entry.meanings[0]?.definitions || [];
    let output = "";
    meanings.slice(0, 2).forEach((def, idx) => {
      output += `<div class="detail-item"><b>${idx + 1}.</b> ${def.definition}</div>`;
    });
    detailsDiv.innerHTML = output || "No meanings found.";

    audioIcon.style.display = "block";

    audioIcon.onclick = () => {
      const text = `${entry.word}. ${meanings.slice(0, 2).map(d => d.definition).join(". ")}`;
      if (text.trim() !== "") {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "hi-IN"; 
        speechSynthesis.speak(utterance);
      } else {
        alert("No text available to speak!");
      }
    };

  } catch (err) {
    detailsDiv.innerHTML = `<p style="color:#ff7675;">❌ ${err.message}</p>`;
  }
}

//     // const phonetics = entry.phonetics.find(p => p.audio);
//     // if (phonetics && phonetics.audio) {
//     //   audioIcon.style.display = "block";
//     //   audioIcon.onclick = () => {
//     //     const audio = new Audio(phonetics.audio);
//     //     audio.play();
//     //   };
//     // }

