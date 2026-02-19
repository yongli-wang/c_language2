<template>
	<div class="login_view">
<div class="form" style="z-index: 1;">
    <div class="logo"></div>
    <div class="projectName">{{projectName}}</div>
    <div class="tip"></div>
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
					<div class="label">
						用户类型：
					</div>
				  <el-select v-model="loginForm.role" placeholder="请选择用户类型">
					<el-option v-for="(item,index) in userList" :label="item.roleName" :value="item.roleName"></el-option>
				  </el-select>
				</div>

				<el-button class="login" v-if="loginType==1" @click="handleLogin">登录</el-button>


    <div class="forget-row">
        <div class="register-row">
                    <el-button class="register" @click="handleRegister('jiaoshi')">注册教师</el-button>

        </div>

    </div>
    <div class="form-circle1"></div>
    <div class="form-circle2"></div>
</div>
<div class="circle1"></div>
<div class="circle2"></div>
<div class="circle3"></div>
<div class="circle4"></div>
	</div>
</template>
<script setup>
	import {
		ref,
		getCurrentInstance,
		nextTick,
		onMounted,
		onUnmounted,
	} from "vue";
	import { useStore } from 'vuex'
	const store = useStore()
	const projectName = ref(`C语言程序设计课程资源共享与交流平台`)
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
				verifySlider.value.reset()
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
			context?.$toolUtil.storageSet("Token", res.data.token);
			context?.$toolUtil.storageSet("role", loginForm.value.role);
			context?.$toolUtil.storageSet("sessionTable", tableName.value);
			if(tableName.value=='jiaoshi'){
				context?.$toolUtil.storageSet("isAdmin", 1);
			}
			context?.$toolUtil.storageSet("adminName", loginForm.value.username);
            //vuex中获取用户信息并保存
			store.dispatch('user/getSession').then(res=>{
                context?.$router.push('/')
            })
		}, err => {
		})
	}
	//获取菜单
	const getMenu=()=> {
      let params = {
        page: 1,
        limit: 1,
        sort: 'id',
      }

      context?.$http({
        url: "menu/list",
        method: "get",
        params: params
      }).then(res => {
          menus.value = JSON.parse(res.data.data.list[0].menujson)
          for (let i = 0; i < menus.value.length; i++) {
            if (menus.value[i].hasBackLogin=='是') {
              userList.value.push(menus.value[i])
            }
          }
			loginForm.value.role = userList.value[0].roleName
          context?.$toolUtil.storageSet("menus", JSON.stringify(menus.value));
      })
    }
	//初始化
	const init = () => {
		getMenu();
	}
	onMounted(()=>{
		init()


	})
</script>

<style lang="scss">
	.login_view {
        background-image: url("http://clfile.zggen.cn/20250912/9d4da88b16f643c0854a963969237413.jpg")!important;
	}
.login_view {
    background:url(http://clfile.zggen.cn/20250912/9d4da88b16f643c0854a963969237413.jpg) no-repeat center top / cover;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
}

.login_view .form {
    background: url(http://clfile.zggen.cn/20250912/e6fee9ac87d24226a0cb1078dee9db11.png) no-repeat 25px center / 400px auto,url(http://clfile.zggen.cn/20250912/186464e166914fe1a55c9fca9c7cd305.png) repeat-y left center / 450px auto,#fffdfd;
    width: 1000px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    padding: 30px 100px 30px 500px;
    border-radius: 20px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    overflow: hidden;
}
.login_view .form2 {
    width: 100%;
    background: rgba(255,255,255,.8);
    padding: 20px 40px;
    border: 3px solid #DDA0DD;
    border-bottom-left-radius: 50% 20px;
    border-bottom-right-radius: 50% 20px;
    border-top-left-radius: 10% 20px;
    border-top-right-radius: 10% 20px;
    position: relative;
}

.login_view .projectName {
    font-size: 22px;
    color: var(--theme);
    font-weight: 700;
    width: 100%;
    text-align: center;
    margin-top: 20px;
    text-shadow: 0px 0px 0px rgba(0, 0, 0, 0.3);
}

.login_view .tip {
    font-size: 16px;
    width: 100%;
    text-align: center;
    margin-top: 10px;
    color: #6b7280;
}

.login_view .form-item {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    margin-top: 20px;
    background: #fff !important;
    padding: 0;
    border: 0px solid #d1d5db;
    line-height: 50px;
    border-radius: 10px;
}

.login_view .el-input__wrapper {
    border: none;
    outline: none;
    box-shadow: none!important;
    padding: 0;
    background: none!important;
}

.login_view .form-item .el-input__inner {
    background:none;
    height: var(--input-height);
    line-height: var(--input-height);
    border: 1px solid #d1d5db;
    padding: 0 10px;
    border-radius: 6px;
    font-size: 16px;
}
.login_view .form-item .el-input__inner:focus {
    border: 1px solid var(--theme);
}

.login_view .form-item .el-select .el-select__wrapper{
    background: none;
    height: var(--input-height);
    line-height:var(--input-height);
    box-shadow:none;
    border: 1px solid #d1d5db;
    padding: 0 10px;
    border-radius: 6px;    
    font-size: 16px;
}
.login_view .form-item .el-select .el-select__wrapper:focus {
    border: 1px solid var(--theme);
}
.el-select__wrapper.is-focused {
    box-shadow: none !important;
    border: 1px solid var(--theme) !important;
}
.el-select__wrapper.is-hovering:not(.is-focused) {
    box-shadow: none !important;
    border: 1px solid var(--theme) !important;
}
.el-select__wrapper.is-disabled,.el-select__wrapper.is-disabled:hover {
    box-shadow: none !important;
    border: 1px solid var(--theme) !important;
}
.el-select__wrapper.is-disabled.is-focus {
    box-shadow: none !important;
    border: 1px solid var(--theme) !important;
}
.el-select-dropdown__item.is-selected {
    color: var(--theme) !important;
    font-weight: 600;
}

.login_view .form-item .label {
    width: 100%;
    background: none;
    color: #333;
    font-size: 16px;
    padding: 0 10px;
    line-height: 34px;
}
.login_view .form-item .el-icon{
    font-size:18px;
    top: 4px;
}
.el-input .el-input__password {
    margin-right: 10px;
}

/* 验证码 */
.login_view .form-item.code {
    position: relative;
}
.login_view .form-item.code .el-input{
    flex:1
}
.login_view .form-item.code .code-info{
    width: 120px;
    background: #a2c5ad30;
    flex-shrink: 0;
    display: flex;
    justify-content: space-around;
    font-size: 20px;
    border-radius: 8px;
    border: 0px solid var(--theme);
    height: var(--input-height);
    line-height: var(--input-height);
    margin:0 0 0 10px;
}

.login_view .form-item.roles {
    position: relative;
    background: none;
    display: flex;
    gap: 0px;
    padding: 0;
}

.login_view .el-radio.role {
    background: #fff;
    border: 1px solid #eee;
    padding: 10px;
    flex: 1;
    margin-right: 0;
    border-radius: 8px;
}

.login_view .login {
    width: 100%;
    margin-top: 20px;
    height: 50px;
    background: #253239;
    border: none;
    color: #fff;
    font-size: 18px;
    border-radius: 8px;
}
.login_view .face{
    width: 100%;
    margin-top: 20px;
    height: 50px;
    line-height: 50px;
    background: #a2c5ad;
    border: none;
    color: #fff;
    font-size: 18px;
    text-align: center;
    margin-left: 0;
    border-radius: 8px;
}

.login_view .forget-row {
    width: 100%;
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
}

.login_view .register {
    background: none;
    border: none;
    font-size: 16px;
}

.login_view .register:hover{
    color:var(--theme);
}

.login_view .forget {
    background: none;
    border: 0;
    font-size: 16px;   
}
.login_view .forget:hover{
    color:var(--theme);
}

.login_view .logo {
    background: url(http://clfile.zggen.cn/20250725/889d208e5ddd4107bce6600713cdf6d1.webp);
    background-size: 100% 100%;
    width: 80px;
    height: 80px;
    animation: float 3s ease-in-out infinite;
    display: none;
}

.card-decoration-1 {
    position: absolute;
    top: -20px;
    right: -15px;
    width: 60px;
    height: 60px;
    background: #FF7F50;
    border-radius: 50% 50% 0 50%;
    z-index: -1;
}
.card-decoration-2 {
    position: absolute;
    bottom: -15px;
    left: -15px;
    width: 40px;
    height: 40px;
    background: #ADD8E6;
    border-radius: 50% 0 50% 50%;
    z-index: -1;
}

</style>