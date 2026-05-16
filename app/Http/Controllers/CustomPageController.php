<?php

namespace App\Http\Controllers;

use App\Events\CustomEvent;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Custom;
use Illuminate\Support\Facades\Auth;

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
        
        $custom = Custom::create($request->only(['user_id','title', 'content']));

        CustomEvent::dispatch($custom->id);
  
        return redirect()->route('custom-page.index',["id" => $custom->id,"user_id" => Auth::user()->id])->with('success', 'Custom page created successfully!');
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