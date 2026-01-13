<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Todo;

class TodoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Todo::all();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // バリデーション：titleは必須で、文字列、最大255文字
        $request->validate([
            'title' => 'required|string|max:255',
        ]);

        // titleのみを取得してTodoとして保存
        $todo = Todo::create($request->only('title'));

        // 201（Created）でJSON形式で返却
        return response()->json($todo, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        // IDに該当するTodoを取得（存在しない場合はエラー）
        $todo = Todo::findOrFail($id);

        // Todoを削除
        $todo->delete();

        // 204（No Content）を返却（中身なし）
        return response()->json(null, 204);
    }
}
