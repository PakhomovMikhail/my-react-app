import { useEffect, useState } from "react";
import './App.css';

export const App = () => {
  const [list, setList] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const refreshList = async () => {
    const response = await fetch("http://localhost:3000");
    const newList = await response.json();
    setList(newList);
  };

  const formHandler = async () => {
    if (name !== "" && description !== "") {
      const body = { name, description };
      await fetch("http://localhost:3000", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      setName("");
      setDescription("");
      await refreshList();
    }
  };

  useEffect(() => {
    refreshList();
  }, []);

  console.log(list);

  return (
    <div className="body_1">
      <span className="main_text">Трекер задач</span> <br />
      <span className="j_text">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea nostrum qui optio dicta reiciendis quos neque, error rerum in voluptas saepe tempora iste minus aliquid veniam? Alias quasi aliquam facere?
      </span> <br />
      <span className="j_text">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Error eaque doloribus vel eveniet voluptate quaerat tempora itaque officiis. Debitis aliquam minus voluptatibus. Excepturi ratione quia, unde neque voluptas accusamus! Ullam.
      </span> <br /> <br />

      <div id="forma">
        <p>Name</p>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.currentTarget.value)}
        />
        <p>Description</p>
        <textarea
          name=""
          id=""
          value={description}
          onChange={e => setDescription(e.currentTarget.value)}
        ></textarea>
        <br />
        <button className="submit" onClick={formHandler}>
          Добавить
        </button>
      </div>

      <div className="page">
        <form action="">
          <div className="card-list">
            {list.map(el => (
              <div className="card" key={el.id}>
                <h3>№{el.id} {el.name}</h3>
                <div className="card-content">
                  <p className="description">{el.description}</p>
                  <div className="card-sub-content">
                    <span><b>Статус задачи:</b> {el.finished_at == null ? 'Активна' : 'Завершена'}</span>
                    <span><b>Дата начала задачи:</b> {el.created_at}</span>
                    <span><b>Дата конца задачи:</b> {el.finished_at}</span>
                  </div>
                  <button type="button" className="card-submit">
                    Завершить задачу
                  </button>
                </div>
              </div>
            ))}
          </div>
        </form>
      </div>
    </div>
  );
};
