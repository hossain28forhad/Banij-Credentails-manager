<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use App\Services\ActivityLogger;

class UserController extends Controller
{
    public function index(): Response
    {
        abort_unless(
            auth()->user()->hasAnyRole(['Super Admin', 'Developer']),
            403
        );

        $users = User::role(['Developer', 'Executive'])
            ->with('roles:id,name')
            ->latest()
            ->get(['id', 'name', 'email', 'created_at']);

        return Inertia::render('users/index', [
            'users' => $users,
            'canManage' => auth()->user()->hasRole('Super Admin'),
        ]);
    }

    public function store(Request $request)
    {
        abort_unless(
            auth()->user()->hasRole('Super Admin'),
            403
        );

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8'],
            'role' => ['required', Rule::in(['Developer', 'Executive'])],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'email_verified_at' => now(),
        ]);

        $user->assignRole($validated['role']);

        ActivityLogger::log(
            'User Management',
            'created',
            "New {$validated['role']} account created: {$user->name} ({$user->email})"
        );

        return back()->with('success', 'Account created successfully.');
    }

    public function destroy(User $user)
    {
        abort_unless(
            auth()->user()->hasRole('Super Admin'),
            403
        );

        abort_unless(
            $user->hasRole(['Developer', 'Executive']),
            403
        );

        ActivityLogger::log(
            'User Management',
            'deleted',
            "User account deleted: {$user->name} ({$user->email})"
        );

        $user->delete();

        return back()->with('success', 'Account deleted successfully.');
    }
}
