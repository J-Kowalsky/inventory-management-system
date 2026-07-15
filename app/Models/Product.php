<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    // 一括登録の許可
    protected $fillable = [
        'product_code',
        'product_name',
        'category_id',
        'price',
        'is_active',
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
