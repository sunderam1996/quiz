import { useState } from 'react';
import './App.css';

function App() {
  const questions = [
    {
      title: "Happy Valentine's Day 💖",
      description:
        "A little quiz full of love. Answer honestly and let's see how well you know us 💕",
      options: ["Start 💘"],
      answer: "Start 💘",
    },
    {
      title: "1. Where did we first meet?",
      options: ["Paris", "Prague", "Rome", "Vienna"],
      answer: "Prague",
    },
    {
      title: "2. On which date did we first meet?",
      options: ["14 Feb 2025", "27 May 2025", "1 Jan 2025", "10 June 2025"],
      answer: "27 May 2025",
    },
    {
      title: "3. What is Sunderam's favourite snack?",
      options: ["Chips", "Chocolate", "Rashi", "Pizza"],
      answer: "Rashi",
    },
    {
      title: "4. Where do we want to travel next?",
      options: ["Italy", "Turkey", "Greece", "Spain"],
      answer: "Turkey",
    },
    {
      title: "5. What is Sunderam's favourite thing to do?",
      options: ["Sleeping", "Gaming", "Kalesh", "Cooking"],
      answer: "Kalesh",
    },
    {
      title: "6. How many times have we met?",
      options: ["10", "18", "24", "30"],
      answer: "24",
    },
    {
      title: "7. Which food cuisine do we both like ?",
      options: ["Indian", "Thai", "Continental", "Chinese"],
      answer: "Chinese",
    },
    {
      title: "8. Which family member did Sunderam first meet ?",
      options: ["Rashi's Papa", "Tanmay", "Neelima Mummy", "Rashi's Bewda Driver"],
      answer: "Rashi's Bewda Driver",
    },
    {
      title: "9. What is Rashi's family favourite vegetable ?",
      options: ["Spinach", "Bhadhwa Bhindi", "Cauliflower", "Aubergine"],
      answer: "Bhadhwa Bhindi",
    },
    {
      title: "10. Who is most sassy in Rashi's family ?",
      options: ["Rashi", "Neelima Mummy", "Tanmay", "Rashi's papa"],
      answer: "Neelima Mummy",
    },
    {
      title: "11. Will you be my Valentine? 💘",
      options: ["Yes", "Always"],
      answer: "Always",
    },
  ];

  const teasingMessages = [
  "Wrong answer😏 Try again Sexy 💕",
  "Hmm Nope, Extra BDSM penalty 🤗",
  "Nope, Should I slap you ? 💘",
  "That wasn't it, I will spank you hard, baby 💕",
  "Wrong baby, You need some choking 💘",
];

  const [step, setStep] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");

  const handleClick = (option) => {
    setErrorMsg('');
    if (option === questions[step].answer) {
      setStep(step + 1);
    } else {
      const randomMsg =
      teasingMessages[Math.floor(Math.random() * teasingMessages.length)];
    setErrorMsg(randomMsg);
    }
  };

  return (
    <div className="container">
      <div className="hearts-bg">
        {Array.from({ length: 20 }).map((_, i) => (
          <span key={i} style={{ "--i": Math.random() }}>💖</span>
        ))}
      </div>

      <div className="card mobile-card">
        {step < questions.length ? (
          <>
            <h1>{questions[step].title}</h1>
            {questions[step].description && <p>{questions[step].description}</p>}
            <div className="options">
              {errorMsg && <div className="prompt">{errorMsg}</div>}
              {questions[step].options.map((option, index) => (
                <button key={index} onClick={() => handleClick(option)}>
                  {option}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="final">
            <h1>💖This literally made my day💖</h1>
            <p>
              Mujhe toh bas Tu chahiye <br />
              Na tere se behtar chahiye, Na tere jaisa chahiye <br />
              Mujhe toh sirf Tu chahiye <br /><br />

              Tujhse Mohobbat krna hai galat <br />
              Toh mujhe uss galat ki sazza chahiye <br />
              Par haan sazza ke baad mujhe sirf Tu or Tu chahiye <br /><br/>

              Manzoor hai mujhe logo ki bhali buri baatein sunna <br />
              Par unn bhali buri baaton ke baad mujhe sirf Tu chahiye <br /><br />

              Har Pal, Har Waqt aur Har Lamha <br />
              Mujhe sirf Tu Chahiye<br /><br />
              <b>I LOVE YOU</b>  <br />
              <b>RASHI</b>
            </p>
            <div className="hearts">💗 💖 💕 💘 💝</div>
          </div>
        )}
      </div>
    </div>
  );

}

export default App;
