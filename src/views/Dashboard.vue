
<template>
  <div>
    <div class="mb-6">
      <h2 class="text-3xl font-bold">Dashboard</h2>
      <p class="mt-1 text-base-content/60">
        Welcome back to your application.
      </p>
    </div>

    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <div class="stat rounded-box bg-base-100 shadow">
        <div class="stat-title">Total Users</div>
        <div class="stat-value text-primary">1,250</div>
        <div class="stat-desc">Registered users</div>
      </div>

      <div class="stat rounded-box bg-base-100 shadow">
        <div class="stat-title">Active Users</div>
        <div class="stat-value text-success">980</div>
        <div class="stat-desc">Currently active</div>
      </div>

      <div class="stat rounded-box bg-base-100 shadow">
        <div class="stat-title">Pending</div>
        <div class="stat-value text-warning">24</div>
        <div class="stat-desc">Awaiting review</div>
      </div>
    </div>

    <div class="card mt-6 bg-base-100 shadow">
      <div class="card-body">
        <h3 class="card-title">Recent Activity</h3>
        <p class="text-base-content/60">
          Your recent activity will appear here.
        </p>
      </div>
    </div>
  </div>
</template>
