import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// APIのURL（Laravelで作成したTodo API）
const API_URL = 'http://localhost:8080/api/todos';

function AddTodo() {
  // 入力フォームのタイトルを管理するstate
  const [title, setTitle] = useState('');
  // エラーメッセージを管理するstate
  const [error, setError] = useState('');
  // ページ遷移を行うためのフック
  const navigate = useNavigate();

  // 新しいTodoを追加する非同期関数
  const addTodo = async () => {
    // 入力が空やスペースのみの場合はエラーを表示して処理を中断
    if (!title.trim()) {
      setError('タイトルを入力してください');
      return;
    }

    try {
      // APIにPOSTリクエストを送り、新しいTodoを追加
      await axios.post(API_URL, { title });
      // 追加成功したらトップページ（Todo一覧）に遷移
      navigate('/');
    } catch (err) {
      // エラーが起きた場合はコンソールに表示し、ユーザーにも通知
      console.error(err);
      setError('追加に失敗しました');
    }
  };

  return (
    <div className="container"> 
      <h2>Todo追加</h2>
      <input
        type="text"
        value={title} // 入力値をstateと同期
        onChange={e => setTitle(e.target.value)} // 入力が変わるたびにstate更新
        placeholder="タイトルを入力"
      />
      <button onClick={addTodo}>追加</button> {/* ボタンクリックでaddTodo実行 */}
      {/* エラーがあれば赤文字で表示 */}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default AddTodo;
