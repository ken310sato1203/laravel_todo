import { useEffect, useState } from 'react';
import axios from 'axios';

// APIのエンドポイント（Laravelで定義したAPIのURL）
const API_URL = 'http://localhost:8080/api/todos';

function TodoList() {
  // useStateを使って、todoリストの状態（配列）を管理する
  const [todos, setTodos] = useState([]);

  // APIからtodoデータを取得する非同期関数
  const fetchTodos = async () => {
    const res = await axios.get(API_URL); // GETリクエストでデータを取得
    setTodos(res.data); // 取得したデータをtodosの状態にセット
  };

  // 指定したIDのtodoを削除する非同期関数
  const deleteTodo = async (id) => {
    await axios.delete(`${API_URL}/${id}`); // DELETEリクエストでサーバー側のデータを削除
    // 現在のtodos配列から、削除対象のIDを除外した新しい配列を作成
    setTodos(todos.filter(todo => todo.id !== id));
    /*
      filter() は配列の各要素に対して条件をチェックし、
      true の要素だけを新しい配列として返す。
      この場合、削除された todo の ID 以外のものだけを残す。
    */
  };

  // useEffectは、コンポーネントが最初に表示されたときに一度だけ実行される
  useEffect(() => {
    fetchTodos(); // 初回表示時にTodo一覧を取得
  }, []); // 空の配列を渡すことで「初回のみ」実行

  return (
    <div className="container">
      <h2>Todo一覧</h2>
      <ul>
        {todos.map(todo => ( // todosの中身を1件ずつ表示
          <li key={todo.id}>
            {todo.title}
            {/* 削除ボタンを押すと、deleteTodo関数が実行される */}
            <button onClick={() => deleteTodo(todo.id)} style={{ marginLeft: 10, backgroundColor: "red" }}>
              削除
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
