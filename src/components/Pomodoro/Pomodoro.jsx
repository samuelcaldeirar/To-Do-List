import { useState, useEffect } from "react";
import styles from "./Pomodoro.module.css"

function Pomodoro () {

    const [inputValue, setInputValue] = useState("");
    const [timeLeft, setTimeLeft] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (inputValue.trim() !== "" && inputValue > 0 && !isRunning){
            setTimeLeft(inputValue * 60);
            setIsRunning(true);
            setInputValue("");
        }
    }

    const handlePauseResume = () => {
        setIsRunning((prev) => !prev)
    }

    const handleReset = () => {
        setIsRunning(false);
        setTimeLeft(0);
        setInputValue("");
    }

    useEffect(() => {
        let timer;  
        if (isRunning && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft((prevTime) => prevTime - 1);
            }, 1000);
        } else if (isRunning && timeLeft === 0) {
            setIsRunning(false);
            
        }

        return () => clearInterval(timer);
    }, [isRunning, timeLeft]);



    return (
        <section className={styles.pomodoro}>

            <header className={styles.titulo}>
                <h1>Pomodoro</h1>
            </header>

            <form onSubmit={handleSubmit} className="form" id="pomodoroForm">
                <label htmlFor="tempo"> Defina o Tempo (em minutos): </label> 

                <input
                id="tempo"
                type="number"
                className={styles.formTimer}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)} 
                min="1"
                disabled= { isRunning || timeLeft > 0 }
                />

                <br />

            </form>
                {timeLeft === 0 && (

                    <div className="buttonContainer">
                    <button type= "submit" 
                    className={styles.startButton} 
                    disabled={isRunning || timeLeft > 0 }
                    form="pomodoroForm">
                        Iniciar   
                    </button>
                    </div>
                )}

            {timeLeft > 0 && (

                <div className={styles.controles}>
                    <button onClick={handlePauseResume} className={styles.pauseButton}>
                        {isRunning ? "Pausar" : "Retomar"}
                    
                    </button>
                    <button onClick={handleReset} className={styles.resetButton}>
                        Resetar
                    </button>
                </div>
            )}

            <p className={styles.timerDisplay}>
                {Math.floor(timeLeft / 60)
                .toString()
                .padStart(2, "0")}:

                {(timeLeft % 60).toString().padStart(2, "0")}
            </p>


        </section>
    )
}

export default Pomodoro;