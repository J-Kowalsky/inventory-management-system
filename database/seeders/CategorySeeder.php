<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Category::insert([
            ['category_name' => '食品', 'category_code' => 'FO'],
            ['category_name' => '飲料', 'category_code' => 'DR'],
            ['category_name' => '文房具', 'category_code' => 'ST'],
            ['category_name' => '日用品', 'category_code' => 'HO'],
        ]);
    }
}
