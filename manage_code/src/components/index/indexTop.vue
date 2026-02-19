<template>
	<div class="top_view">
		<div class="projectName">{{projectName}}</div>



			<el-dropdown class="avatar-container" trigger="hover">
				<div class="avatar-wrapper">
					<div class="nickname">欢迎 {{adminName}}</div>
					<img class="user-avatar" :src="store.getters['user/avatar']">
					<el-icon class="el-icon-arrow-down">
						<arrow-down />
					</el-icon>
				</div>
				<template #dropdown>
					<el-dropdown-menu class="user-dropDown" slot="dropdown">
						<el-dropdown-item class="center" @click="centerClick" >
							个人中心
						</el-dropdown-item>
						<el-dropdown-item class="password" @click="updatepasswordClick">
							修改密码
						</el-dropdown-item>
						<el-dropdown-item class="front">
							<span style="display:block;" @click="frontClick">系统前台</span>
						</el-dropdown-item>
						<el-dropdown-item class="backUp" v-if="role=='users'">
							<span style="display:block;" @click="backUp">数据备份</span>
						</el-dropdown-item>
						<el-dropdown-item class="loginOut">
							<span style="display:block;" @click="onLogout">退出登录</span>
						</el-dropdown-item>
					</el-dropdown-menu>
				</template>
			</el-dropdown>

	</div>
	<el-dialog :title="remindForm.title" :append-to-body="true" v-model="remindVisibie" width="60%">
		<div v-html="remindForm.content"></div>
	</el-dialog>

</template>

<script setup>
	import axios from 'axios'
	const moment = window.moment
	import {
		toRefs,
		defineEmits,
		getCurrentInstance,
		ref,
		onBeforeUnmount,
		onMounted,
		computed,
	} from 'vue';
	import {
		useRouter,
		useRoute
	} from 'vue-router';
	const route = useRoute()
	const router = useRouter()
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const baseUrl = ref(context.$config.url)
	const projectName = context.$project.projectName
	const emit = defineEmits(['collapseChange'])
	const role = context.$toolUtil.storageGet('sessionTable')
	const adminName = context.$toolUtil.storageGet('adminName')
	//权限验证
	const btnAuth = (e,a)=>{
		return context?.$toolUtil.isAuth(e,a)
	}

	const props = defineProps({
		collapse: Boolean
	})
	const {collapse} = toRefs(props)

	//获取用户信息
	import { useStore } from 'vuex'
	const store = useStore()
	const user = computed(()=>store.getters['user/session'])
	const avatar = ref(store.state.user.avatar)
	store.dispatch('user/getSession').then(()=>{
		avatar.value = store.state.user.avatar
	})
	const toggleClick = () => {
		emit('collapseChange')
	}
	// 数据备份
	const backUp = () =>{
		ElMessageBox.confirm(`是否备份数据库?`, '数据备份提示', {
			confirmButtonText: '是',
			cancelButtonText: '否',
			type: 'warning',
		}).then(()=>{
			axios.get(process.env.VUE_APP_BASE_API + '/mysqldump', {
			    headers: {
			      token: context?.$toolUtil.storageGet("Token")
			    },
			    responseType: "blob"
			  }).then(({data})=>{
				const binaryData = [];
				binaryData.push(data);
				const objectUrl = window.URL.createObjectURL(new Blob(binaryData, {
				    type: 'application/pdf;chartset=UTF-8'
				}))
				const a = document.createElement('a')
				a.href = objectUrl
				a.download = 'mysql.dmp'
				// a.click()
				// 下面这个写法兼容火狐
				a.dispatchEvent(new MouseEvent('click', {
				    bubbles: true,
				    cancelable: true,
				    view: window
				}))
				window.URL.revokeObjectURL(data)
				message.message("数据备份成功")
			})
		}).catch(_ => {})
	}
	// 退出登录
	const onLogout = () => {
		let toolUtil = context?.$toolUtil
		store.dispatch('delAllCachedViews')
		store.dispatch('delAllVisitedViews')
        store.dispatch('user/loginOut')
		toolUtil.storageClear()
		router.replace({
			name: "login"
		});
	}
	// 跳转前台
	const frontClick = () => {
        window.open(`${context.$config.url}client/index.html#/index/home`,'_blank')
	}
	// 个人中心
	const centerClick = () => {
		router.push(`/${role}Center`)
	}
	// 修改密码
	const updatepasswordClick = () => {
		router.push(`/updatepassword`)
	}
    const remindVisibie = ref(false)
    const remindForm = ref({})
    const timesAll = ref(null)
    const timesOnce = ref(null)
    const getRecommendAll = async ()=>{
        let res = await context.$http.get('popupremind/list',{
            params: {
                type: '全局'
            }
        })
        let list = res.data.data.list
        for (let x in list) {
            if (new Date()>new Date(list[x].remindTime)) {
                let obj = await context.$http.get('storeup/page',{
                    params: {
                        refid: list[x].id,
                        tablename: 'popupremind',
                        type: '61',
                    }
                })
                if (!obj.data.data.list.length) {
                    context.$notify({
                        title: list[x].title,
                        dangerouslyUseHTMLString: true,
                        message: list[x].brief,
                        duration: 0,
                        position: 'bottom-right',
                        onClick() {
                            remindForm.value = list[x]
                            remindVisibie.value = true
                        }
                    })
                    context.$http.post('storeup/add',{
                        userid: store.getters['user/session'].id,
                        refid: list[x].id,
                        tablename: 'popupremind',
                        name: list[x].title,
                        type: '61',
                        picture:''
                    })
                }
            }
        }
        timesAll.value = setTimeout(() => {
            getRecommendAll()
        }, 10000)
    }
    const getRecommendOnce = async ()=>{
        let res = await context.$http.get('popupremind/page',{
            params: {
                type: '私人'
            }
        })
        let list = res.data.data.list
        for (let x in list) {
            if (new Date()>new Date(list[x].remindTime)) {
                let obj = await context.$http.get('storeup/page',{
                    params: {
                        refid: list[x].id,
                        tablename: 'popupremind',
                        type: '61',
                    }
                })
                if (!obj.data.data.list.length) {
                    context.$notify({
                        title: list[x].title,
                        dangerouslyUseHTMLString: true,
                        message: list[x].brief,
                        duration: 0,
                        position: 'top-right',
                        onClick() {
                            remindForm.value = list[x]
                            remindVisibie.value = true
                        }
                    })
                    context.$http.post('storeup/add',{
                        userid: store.getters['user/session'].id,
                        refid: list[x].id,
                        tablename: 'popupremind',
                        name: list[x].title,
                        type: '61',
                        picture:''
                    })
                }
            }
        }
        timesOnce.value = setTimeout(() => {
            getRecommendOnce()
        }, 10000)
    }

    if(context.$toolUtil.storageGet('sessionTable') != 'users'){
        getRecommendAll()
        getRecommendOnce()
    }

    onBeforeUnmount(()=>{
        clearTimeout(timesAll.value)
        clearTimeout(timesOnce.value)
    })
</script>

<style lang="scss" scoped>
</style>
<style lang="scss">
/* 消息徽标容器 */
.message-badge-wrapper {
    margin-right: 15px;
    order: 10;
    position: relative;
    display: flex;
    align-items: center;
    cursor: pointer;
}

.message-badge-wrapper .message-icon {
    color: inherit;
    transition: opacity 0.3s;
}

.message-badge-wrapper:hover .message-icon {
    opacity: 0.8;
}

.message-badge-wrapper .message-badge {
    display: flex;
    align-items: center;
}

/* 徽标数字样式 */
.message-badge-wrapper :deep(.el-badge__content) {
    border: 2px solid #fff;
    font-size: 12px;
    font-weight: bold;
}
.top_view {
    width: calc(100% - 0px);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    padding: 0px 40px 0;
    height: 80px;
    background: #e7efe9;
    border-bottom: 0px solid #e5e6eb;
    box-shadow: 0 0px 0px rgba(0,0,0,.2);
    color: #333;
    font-size: 16px;
    position: fixed;
    top: 0px;
    left: 0px;
    z-index: 9;
}

.top_view .projectName {
    position: relative;
    padding: 0 10px 0 0px;
    line-height: 44px;
    margin-right: auto;
    font-size: 24px;
    font-weight: 600;
}

.top_view .projectName:before {
    content: '';
    width: 23px;
    height: 44px;
    background: url() no-repeat left center;
    position: absolute;
    left: 0px;
    display: block;
}

.top_view .currentDate {
    margin: 3px 30px 0;
    order: 3;
    background: #fff;
    padding:0px 20px;
    border-radius: 30px;
    height: 38px;
    line-height: 38px;
}

/* 公告 */
.top_view .notice-btn {
    margin: 3px 10px 0;
    border: none;
    color: inherit;
    order: 2;
    display: inlien-block;
    background: #fff;
    padding: 0px 20px;
    border-radius: 30px;
    height: 38px;
    line-height: 38px;
}
.top_view .notice-btn:hover {
    opacity: 0.8;
}
.top_view .notice-btn .iconfont{
    font-size: 20px;   
    margin-right: 3px;
}
.top_view .notice-btn span{
    font-size: 16px;
}

.top_view img.user-avatar {
    width: 30px;
    height: 30px;
}

.top_view .avatar-wrapper {
    display: flex;
    align-items: center;
    gap: 6px;
    background: #fff;
    padding: 0px 20px;
    border-radius: 30px;
    height: 40px;
    line-height: 40px;
}

.top_view .el-dropdown{
    color: inherit;  
}
.top_view .nickname {
    order: 2;
    color: inherit;
}

.top_view .avatar-wrapper>.el-icon {
    order: 3;
}
.top_view iframe {
    width: 220px;
    height: 18px;
    order: 2;
}

.el-dropdown {
    order: 11;
}
</style>