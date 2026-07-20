<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;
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

    // 商品登録
    public function store(Request $request)
    {
          // バリデーション
          $validated = $request->validate([
               'category_id'  => 'required|exists:categories,id',
               'product_code' => 'required|max:20',
               'product_name' => 'required|max:100',
               'price'        => 'required|integer|min:0',
               'is_active'    => 'required|boolean',
          ]);

          // 登録
          $product = Product::create($validated);

          // JSONで返却
          return response()->json([
               'success' => true,
               'message' => '商品を登録しました。',
               'product' => $product,
          ]);
    }
}