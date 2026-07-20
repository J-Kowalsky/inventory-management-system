<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Category;

class CategoryController extends Controller
{
    //カテゴリー一覧を取得
    public function index() {
        return Category::select('id', 'category_name', 'category_code')
        ->orderBy('id')
        ->get();
    }
}
