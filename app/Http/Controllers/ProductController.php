<?php
namespace App\Http\Controllers;
use App\Models\Product;

class ProductController extends Controller
{

     // 商品一覧表示
    public function index()
    {
         return response()->json(Product::all());
    }



    //  商品詳細表示
   
    public function show($id)
    {
       return response()->json(Product::find($id));
    }
}