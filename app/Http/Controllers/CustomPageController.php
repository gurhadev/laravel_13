<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Custom;

class CustomPageController extends Controller
{

    public function index(){
        return Inertia::render('custom-page');
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        Custom::create($request->only(['title', 'content']));

        return redirect()->route('custom-page.index')->with('success', 'Custom page created successfully!');
    }
    public function edit(string $id)
    {
        $custom = Custom::findOrFail($id);
        return Inertia::render('custom-page-edit', ['custom' => $custom]);
    }

    public function update(Request $request, string $id)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        $custom = Custom::findOrFail($id);
        $custom->update($request->only(['title', 'content']));

        return redirect()->route('custom-page.edit', ['id' => $id])->with('success', 'Custom page updated successfully!');
    }   

}