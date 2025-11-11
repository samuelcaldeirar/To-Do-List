import { useEffect, useState } from "react";

import styles from "./ToDo.module.css"

function Todo () {

    const [inputValue, setInputValue] = useState("");
    const [tarefas, setTarefas] = useState(() => {
        try {
            const tarefasSalvas = localStorage.getItem("tarefas")
            return tarefasSalvas ? JSON.parse(tarefasSalvas) : [];
        } catch (error) {
            console.error("Erro ao carregar tarefas do localStorage:", error)
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem("tarefas", JSON.stringify(tarefas));
        } catch (error) {
            console.error("Erro ao salvar tarefas no localStorage:", error)
        }
    }, [tarefas]);

    const handleChange = (e) => {
        setInputValue(e.target.value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (inputValue.trim() !== '') {
            const novoTodo = {
                id: crypto.randomUUID(),
                text: inputValue.trim(),
            }
            setTarefas((prevTarefas) => [...prevTarefas, novoTodo]);
            setInputValue("");
        }
    }
    
    const handleApagar = (id) => {
       setTarefas((prevTarefas) => prevTarefas.filter(tarefa => tarefa.id !== id));
    };

    const handleCompletar = (id) => {
        setTarefas((prevTarefas) =>
        prevTarefas.map((tarefa) =>
            tarefa.id === id ? {...tarefa, concluida: !tarefa.concluida} : tarefa)
        )
    };
    
    return (
        <section className={styles.todo}>
            
            <header>
                <h1 className={styles.titulo}>Tarefas</h1>
            </header>

            <form onSubmit={handleSubmit}>
                <label htmlFor="tarefa" className={styles.label}>Adicione a nova tarefa: </label>

                <input
                id="tarefa"
                type="text"
                className={styles.formTarefa}
                value={inputValue}
                onChange={handleChange} />


                <button type="submit" className={styles.addButton} disabled={!inputValue.trim()}>
                    Adicionar
                    </button>
            </form>

            {tarefas.length === 0 && <p className={styles.empty}>Não há tarefas listadas.</p>}

            <ol className={styles.listaTarefas}>
                {tarefas.map((tarefa) => (
                        <li key={tarefa.id}>
                            <span   className={styles.textoTarefa}>
                                {tarefa.concluida ? <del>{tarefa.text}</del> : tarefa.text}
                            </span>

                    <div className={styles.botoesAcao}>
                        <button onClick={() => handleCompletar(tarefa.id)} className={styles.completar}>
                            ✅
                        </button>

                         <button onClick={() => handleApagar(tarefa.id)} className={styles.apagar}>
                            🗑️
                         </button>
                    </div>
                        </li>
                ))}
            </ol>

        </section>
    )
}

export default Todo;