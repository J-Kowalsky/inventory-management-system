<?php
namespace App\Http\Controllers;
use App\Models\Product;

class ProductController extends Controller
{

     // 商品一覧表示
    public function index()
    {
         return response()->json(Product::with('category')->get());
    }



    //  商品詳細表示
   
    public function show($id)
    {
       return response()->json(Product::with('category')->findOrFail($id));
    }
}