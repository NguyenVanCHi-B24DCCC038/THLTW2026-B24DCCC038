import { useState } from "react";

const choices = ["Kéo", "Búa", "Bao"];

function Game() {
    const [result, setResult] = useState("");
    const [history, setHistory] = useState<string[]>([]);

    const playGame = (playerChoice: string) => {
        const computerChoice = choices[Math.floor(Math.random() * 3)];

        let gameResult = "";

        if (playerChoice === computerChoice) {
            gameResult = "Hòa";
        } else if (
            (playerChoice === "Kéo" && computerChoice === "Bao") ||
            (playerChoice === "Búa" && computerChoice === "Kéo") ||
            (playerChoice === "Bao" && computerChoice === "Búa")
        ) {
            gameResult = "Bạn thắng";
        } else {
            gameResult = "Bạn thua";
        }

        const round = `Bạn: ${playerChoice} | Máy: ${computerChoice} → ${gameResult}`;

        setResult(round);
        setHistory([round, ...history]);
    };

    return (
        <div style={{ textAlign: "center", marginTop: 40 }}>
            <h2>Game Oẳn Tù Tì</h2>

            <div style={{ marginBottom: 20 }}>
                <button onClick={() => playGame("Kéo")}>Kéo</button>
                <button onClick={() => playGame("Búa")} style={{ margin: "0 10px" }}>
                    Búa
                </button>
                <button onClick={() => playGame("Bao")}>Bao</button>
            </div>

            <h3>{result}</h3>

            <h4>Lịch sử ván đấu</h4>
            <ul>
                {history.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
}

export default Game;