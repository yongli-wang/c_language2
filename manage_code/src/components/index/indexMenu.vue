<template>
	<div class="menu_wrapper" :class="{'menu_wrapper_collapse':collapse}">
		<el-scrollbar wrap-class="scrollbar-wrapper" class="menu_scrollbar">
			<el-menu :default-openeds="[]" :unique-opened="true" :default-active="menuIndex" class="menu_view"
				:collapse="collapse">
				<el-menu-item class="first-item" index="/" @click="menuHandler('')">
					<i class="iconfont icon-zhuye2" v-if="collapse?false:true"></i>
					<template #title>
						<span>首页</span>
					</template>
				</el-menu-item>
                <template v-for=" (item,index) in menuList.backMenu">
                    <el-sub-menu v-if="item.child.length>1"  class="first-item" :index="item.menu">
                        <template #title>
                            <i class="iconfont" :class="item.fontClass" v-if="collapse?false:true"></i>
                            <span>{{ item.menu }}</span>
                        </template>
                        <el-menu-item class="second-item" v-for=" (child,sort) in item.child" :key="sort"
                            :index="getPath(child.classname||child.tableName,child.menuJump)"
                            @click="menuHandler(child.classname||child.tableName,child.menuJump)">{{ child.menu }}
                        </el-menu-item>
                    </el-sub-menu>
                    <el-menu-item v-else class="first-item"
                                  :index="getPath(item.child[0].classname||item.child[0].tableName,item.child[0].menuJump)"
                                  @click="menuHandler(item.child[0].classname||item.child[0].tableName,item.child[0].menuJump)">
                        <i class="iconfont" :class="item.fontClass" v-if="collapse?false:true"></i>
                        <template #title>
                            <span>{{ item.child[0].menu }}</span>
                        </template>
                    </el-menu-item>
                </template>
			</el-menu>
		</el-scrollbar>
	</div>
</template>

<script setup>
	import menu from '@/utils/menu'
	import {
		ref,
		toRefs,
		getCurrentInstance,
		nextTick,
        watch
	} from 'vue';
	import { useStore } from 'vuex'
	const store = useStore()
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	//props
	const props = defineProps({
		collapse: Boolean
	})
	const {
		collapse
	} = toRefs(props)
	//data
	const menuList = ref([])
	const role = ref('')
	//权限验证
	const btnAuth = (e,a)=>{
		return context?.$toolUtil.isAuth(e,a)
	}
	const init = () => {
		const menus = menu.list()
		if (menus) {
			menuList.value = menus
		}
		role.value = context?.$toolUtil.storageGet('role')

		for (let i = 0; i < menuList.value.length; i++) {
			if (menuList.value[i].roleName == role.value) {
				menuList.value = menuList.value[i];
				break;
			}
		}
	}
    // 默认菜单index
    const menuIndex = ref('')
    watch(() => context.$router.currentRoute.value,(value, oldValue) => {
        menuIndex.value = decodeURIComponent(value.fullPath)
    },{
        immediate:true
    })
	const getPath = (name,menuJump) => {
        if(name == 'center'){
            return `/${role.value}Center`
        }else if(name == 'storeup'){
            return `/storeup?type=${menuJump}`
        }else if(name == 'exampaper' && menuJump == '12'){
            return '/exampaperlist'
        }else if(name == 'examrecord' && menuJump == '22'){
            return '/examfailrecord'
        }else{
            return `/${name}${menuJump?'?menuJump='+menuJump:''}`
        }
	}
    const menuHandler = (name,menuJump) => {
        let url = getPath(name,menuJump)
        context.$router.push(url)
    }
	init()
</script>

<style>
.decorate-preview {
}
.decorate-preview > div:first-of-type{
   background: #e7efe9;
}

.main-container {
    margin-left: 220px;
    margin-top: 0px;
    padding: 1px;
    min-height: calc(100vh - 0px);
    padding: 80px 0 0!important;
}
.menu_wrapper{
    background: #fff;
    width: 200px;
    position: fixed;
    top:80px;
    left: 25px;
    bottom: 25px;
    height: calc(100vh - 100px);
    padding: 20px 10px;
    border-right: 0px solid var(--theme50);
    border-radius: 10px;
}
.menu_wrapper .menu_view {
    background-color: var(--el-menu-bg-color);
    border-right:none;
    box-sizing: border-box;
    list-style: none;
    margin: 0;
    padding-left: 0;
    position: relative;
    padding: 0 0 200px;
}

/** 无下拉的 **/
.el-menu-item {
    align-items: center;
    border-bottom: 0px solid transparent;
    color: #000;
    font-size: 16px;
    border: 0px solid #fff;
    border-radius: 30px;
    height: 45px;
}
.el-menu-item:hover{
    background: none !important; 
    color: var(--theme) !important; 
    border: 0px solid var(--theme);
    border-color: var(--theme20) var(--theme20);
    border-width: 0px 0px;
    border-radius: 30px;
}
.el-menu-item.is-active{
    background:none !important; 
    color: var(--theme) !important; 
    font-size: 16px !important; 
    border-bottom: none;
    border: 0px solid var(--theme);
    border-color: var(--theme20) var(--theme20);
    border-width: 0px 0px;
    border-radius: 30px;
}
.el-menu-item.is-active span{
    color: var(--theme) !important; 
}
.el-menu-item.is-active .iconfont{
    color: var(--theme) !important; 
}
.el-menu-item .iconfont{
    margin-right: 10px;
}

/** 有下拉的 **/
.menu_view .first-item{
    position: relative;
    margin: 0 0 5px 0;
}
.menu_view .first-item .el-sub-menu__title{
    color: #000;
    font-size: 16px;
    border: 0px solid #fff;
    border-radius: 30px;
    height: 45px;
}
.menu_view .first-item .el-sub-menu__title:hover{
    background: none; 
    color: var(--theme);
    border: 0px solid var(--theme);
    border-color: var(--theme20) var(--theme20);
    border-width: 0px 0px;
    border-radius: 30px;
}
.el-sub-menu.is-active .el-sub-menu__title{
    background: none; 
    border-bottom: none;
    font-size:16px;
    border: 0px solid var(--theme);
    border-color: var(--theme20) var(--theme20);
    border-width: 0px 0px;
    border-radius: 30px;
}
.el-menu-item.is-active,.el-sub-menu.is-active .el-sub-menu__title {
    background: none;  
    color: var(--theme)!important;
    font-size: 16px;
}
.el-menu-item:not(.is-disabled):focus, .el-menu-item:not(.is-disabled):hover {
    background: var(--theme-light4);
}
.menu_view .first-item .el-sub-menu__title .iconfont{
    margin-right: 10px;
}
.menu_wrapper {
    --el-menu-bg-color: none;
    --el-menu-active-color: var(--theme-dark);
}
.el-menu-item .el-sub-menu__icon-more{
    color: #fff;
}

/** 二级盒子 **/
.el-menu {
    background: #dcf1e3;
    padding: 20px 0;
    position: relative;
    margin: 10px 0 0;
    border-radius: 10px;
}
.el-menu::before {
    content: "";
    background: url(http://clfile.zggen.cn/20250911/35c1d5e3cbad4f5d8edec30bf5836330.png) no-repeat left top;
    width: 18px;
    height: 10px;
    position: absolute;
    top: -10px;
    left: 20px;
}

li.el-menu-item.second-item {
    padding-left:20px !important;
    border:0px solid #fff;
    height: 40px;
    margin: 0px 0;
    color: #253239; 
}
li.el-menu-item.second-item::before {
    content: "•"; 
    color: #253239; 
    font-size: 20px; 
    margin-right: 5px;
}
li.el-menu-item.second-item:hover{
    background: none !important;
    color: var(--theme)!important;
    border:0px solid var(--theme50);
}
li.el-menu-item.second-item:hover::before{
    color:var(--theme);
}
li.el-menu-item.second-item.is-active{
    background: none !important;
    color: var(--theme)!important;
    border:0px solid var(--theme50);
}
li.el-menu-item.second-item.is-active::before{
    color:var(--theme);
}
i.el-icon.el-sub-menu__icon-more {
    color: #fff;
}

</style>