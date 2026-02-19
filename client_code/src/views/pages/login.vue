<template>
    <div class="login_view">
  <div class="inner">
    <div class="form" style="z-index: 1">
      <div class="projectName">{{ projectName }}</div>
				<div class="form-item userName" v-if="loginType==1">
					<div class="label">
						账号：
					</div>
					<el-input class="item-input" v-model="loginForm.username" placeholder="请输入账号" name="username" />
				</div>

				<div class="form-item password" v-if="loginType==1">
					<div class="label">
						密码：
					</div>
					<el-input class="item-input" v-model="loginForm.password" type="password" show-password placeholder="请输入密码" @keydown.enter.native="handleLogin"  />
				</div>


				<div class="form-item roles" v-if="userList.length>1">
				  <el-radio class="role" v-for="(item,index) in userList" :key="index" v-model="loginForm.role"
					:label="item.roleName">{{item.roleName}}</el-radio>
				</div>

      <div class="login-forget-row">
          
				<el-button class="login" v-if="loginType==1" @click="handleLogin">登录</el-button>



      </div>
      <div class="register-row">
                    <el-button class="register" @click="handleRegister('yonghu')">注册用户</el-button>

      </div>
    </div>
  </div>
    </div>
</template>
<script setup>
	import {
		ref,
		getCurrentInstance,
		nextTick,
		onMounted,
	} from "vue";
	import {
		useStore
	} from 'vuex';
	const store = useStore()
    const projectName = ref(`C语言程序设计课程资源共享与交流平台`)
	import menu from '@/utils/menu'
	const userList = ref([])
	const menus = ref([])
	const loginForm = ref({
		role: '',
		username: '',
		password: ''
	})
	const tableName = ref('')
	const loginType = ref(1)
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	//注册
    const handleRegister = (tableName) => {
    	context?.$router.push(`/${tableName}Register`)
    }
	const handleLogin = () => {
		if (!loginForm.value.username) {
			context?.$toolUtil.message('请输入用户名', 'error')
			return;
		}
		if (!loginForm.value.password) {
			context?.$toolUtil.message('请输入密码', 'error')
			return;
		}
		if (userList.value.length > 1) {
			if (!loginForm.value.role) {
				context?.$toolUtil.message('请选择角色', 'error')
				verifySlider.reset()
				return;
			}
			for (let i = 0; i < menus.value.length; i++) {
				if (menus.value[i].roleName == loginForm.value.role) {
					tableName.value = menus.value[i].pathName||menus.value[i].tableName;
				}
			}
		} else {
			tableName.value = userList.value[0].pathName||userList.value[0].tableName;
			loginForm.value.role = userList.value[0].roleName;
		}
		login()
	}
	const login = () => {
		context?.$http({
			url: `${tableName.value}/login?username=${loginForm.value.username}&password=${loginForm.value.password}`,
			method: 'post'
		}).then(res => {
			context?.$toolUtil.storageSet("frontToken", res.data.token);
			context?.$toolUtil.storageSet("frontRole", loginForm.value.role);
			context?.$toolUtil.storageSet("frontSessionTable", tableName.value);
			store.dispatch('user/getSession')
			let path = context?.$toolUtil.storageGet('toPath')
			if (path && path!='/login') {
				context?.$router.replace(path)
				context?.$toolUtil.storageRemove('toPath')
				return
			}
			context?.$router.replace(`/index/${tableName.value}Center`)
		},err=>{
		})
	}
	//获取菜单
	const getMenu= async ()=> {
		let arr = menu.list()
		if(!arr){
			let res = await context?.$http.get("menu/list")
			context?.$toolUtil.storageSet("menus", res.data.data.list[0].menujson);
			arr = JSON.parse(res.data.data.list[0].menujson)
		}
		menus.value = arr
		for (let i = 0; i < menus.value.length; i++) {
			if (menus.value[i].hasFrontLogin=='是') {
				userList.value.push(menus.value[i])
			}
		}
    }
	//初始化
	const init = async () => {
		await getMenu();
		loginForm.value.role = userList.value[0].roleName
	}
	onMounted(()=>{
		init()

	})
</script>

<style lang="scss">
	.login_view {
        background-image: url("http://clfile.zggen.cn/20251224/fff024e959fa46e6b3de5612216eeaa1.webp")!important;
	}
.login_view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  position: relative;
  overflow: hidden;
  background-size: 100% 100%;
  background-repeat: no-repeat;
}

.login_view .inner {
  background: none;
  width: 500px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-left: 10%;
}

.login_view .form {
    background: #fff;
    width: 100%;
    height: auto;
    margin: 0 auto;
    padding: 30px 30px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    position: relative;
    border-radius: 30px 30px 30px 30px;
    border: 1px solid #000000;
}

.login_view .projectName {
  font-size: 24px;
  font-weight: 700;
  width: 100%;
  text-align: center;
}

.login_view .form-item {
  width: 100%;
  display: flex;
  align-items: center;
  margin-top: 20px;
  background: #f8f8f8;
  border: 1px solid #000;
  padding: 0px;
  border-radius: 6px;
  line-height: 40px;
  height: 50px;

  &:hover{
    border-color:var(--btn-bg-color-);
  }
}

.login_view .el-input__wrapper {
  border: none;
  outline: none;
  box-shadow: none !important;
  background-color: transparent;
}

.login_view .label {
  color: #000000;
  padding: 0 10px;
  font-size: 16px;
  flex: none;
}

.login_view .code-info {
  width: 120px;
  flex-shrink: 0;
  display: flex;
  justify-content: space-around;
  font-size: 20px;
  position: absolute;
  right: -140px;
  border-radius: 10px;
  line-height: 50px;
  cursor: pointer;
  background: var(--btn-bg-color-);
}

.login_view .form-item.code {
  margin-right: 140px;
  position: relative;
}

.login_view .form-item.roles {
  position: relative;
  background: none;
  border: none;
  display: flex;
  gap: 20px;
  padding: 0;
  margin-top: 50px;
}

.login_view .el-radio.role {
  background: #fff;
  border: 1px solid #eee;
  padding: 10px;
  flex: 1;
  margin-right: 0;
  border-radius: 8px;
}

.login_view .form-item.roles:before {
  content: '选择角色';
  position: absolute;
  top: -40px;
  left: 0;
}

.login_view .login-forget-row{
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
}

.login_view .login {
  --btn-bg-color-0: rgba(205, 243, 0, 0.0);
  --btn-bg-color-3: rgba(205, 243, 0, 0.3);
  --btn-bg-color-4: rgba(205, 243, 0, 0.4);
  --btn-bg-color-5: rgba(205, 243, 0, 0.5);
  --btn-bg-color-6: rgba(205, 243, 0, 0.6);
  padding: 4px 15px;
  width: 170px;
  font-size: 24px;
  height: 45px;
  background: var(--btn2-bg-color-);
  box-shadow: 0 4px 15px var(--btn-bg-color-3);
  animation: pulse-breath 2s ease-in-out infinite;
  border-radius: 35px 35px 35px 35px;
  border: 1px solid #000000;
  margin: 0;
  
  
  
  
  
  

  &:hover {
    background: var(--btn2-bg-hover-color-);
    animation: pulse-hover 0.6s ease-in-out infinite;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px var(--btn-bg-color-5);
  }

  &:active {
    animation: none;
    transform: scale(0.95);
  }
}
.login_view .el-button.face {
  width: 170px;
  height: 45px;
  background: var(--btn2-bg-color-);
  color: var(--btn2-font-color-);
  font-size: 18px;
  margin-left: 0;
  border-radius: 35px 35px 35px 35px;
  border: 1px solid #000000;
}

.login_view .forget-row {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.login_view .register {
  background: none;
  border: 2px solid;
}

.login_view .forget {
  background: none;
  border: 0;
}


@keyframes pulse-breath {
  0%,
  100% {
    box-shadow: 0 4px 15px var(--btn-bg-color-3), 0 0 0 0 var(--btn-bg-color-4);
  }
  50% {
    box-shadow: 0 4px 15px var(--btn-bg-color-3), 0 0 0 8px var(--btn-bg-color-0);
  }
}

@keyframes pulse-hover {
  0%,
  100% {
    box-shadow: 0 6px 20px var(--btn-bg-color-5), 0 0 0 0 var(--btn-bg-color-6);
  }
  50% {
    box-shadow: 0 6px 20px var(--btn-bg-color-5), 0 0 0 10px var(--btn-bg-color-0);
  }
}

</style>