<template>
    <div id="app">
        <!--顶部导航栏-->
        <nav class="nav-bar">
            <router-link to="/" class="nav-brand">协作任务板</router-link>
            <div class="nav-links">
                <router-link to="/" class="nav-link">看板</router-link>
                <router-link to="/stats" class="nav-link">统计</router-link>
            </div>
        </nav>
        <!--页面内容区域-->
        <main>
            <router-view />
        </main>
    </div>
</template>

<script setup>
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: -apple-system, "Microsoft YaHei", sans-serif; background: #fafafa; color: #333; }
.nav-bar {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 20px; height: 50px;
    background: #000; color: #fff;
}
.nav-brand { color: #fff; text-decoration: none; font-size: 16px; font-weight: bold; }
.nav-links { display: flex; gap: 16px; }
.nav-link { color: #ccc; text-decoration: none; font-size: 13px; }
.nav-link:hover, .router-link-exact-active { color: #fff; }
main { max-width: 1200px; margin: 0 auto; }
</style>
