<template>
    <div class="register_view">
  <div class="inner">
    <div class="form" style="z-index: 1">
      <div class="projectName">{{ projectName }}注册</div>
			<div class="register_form">
				<div class="list_item list_item-with-error">
					<div class="list_label">用户账号：</div>
					<div class="list_inp_wrap">
						<el-input class="list_inp"
							 v-model="registerForm.yonghuzhanghao"
							 placeholder="请输入用户账号"
							 type="text"
							 @blur="debouncedCheckAccount"
							/>
						<div v-if="accountError" class="field-error">{{ accountError }}</div>
					</div>
				</div>
				<div class="list_item">
					<div class="list_label">密码：</div>
					<el-input class="list_inp"
						 v-model="registerForm.mima"
						 placeholder="请输入密码"
						 type="password"
					     show-password
					 />
				</div>
				<div class="password-strength-wrap" v-if="registerForm.mima">
					<div class="password-strength-bar">
						<div class="strength-segment" v-for="i in 5" :key="i"
							:class="{ active: i <= strengthResult.passedCount }"
							:style="{ backgroundColor: i <= strengthResult.passedCount ? (strengthResult.levelInfo?.color || '#e0e0e0') : '#e0e0e0' }"></div>
					</div>
					<div class="strength-label" :style="{ color: strengthResult.levelInfo?.color || '#999' }">
						{{ strengthResult.levelInfo ? `密码强度：${strengthResult.levelInfo.label}` : '' }}
					</div>
					<div class="strength-rules">
						<span v-for="(passed, key) in strengthResult.rules" :key="key"
							:class="['rule-item', passed ? 'passed' : '']">
							{{ passed ? '✓' : '○' }} {{ ruleNames[key] }}
						</span>
					</div>
				</div>
				<div class="list_item">
					<div class="list_label">确认密码：</div>
					<el-input class="list_inp" v-model="registerForm.mima2" type="password" placeholder="请输入确认密码" show-password />
				</div>
				<div class="list_item">
					<div class="list_label">用户姓名：</div>
					<el-input class="list_inp"
						 v-model="registerForm.yonghuxingming"
						 placeholder="请输入用户姓名"
						 type="text"
						/>
				</div>
				<div class="list_item">
					<div class="list_label">头像：</div>
					<div class="list_file_list">
						<uploads
							action="file/upload"
							tip="请上传头像"
							:fileUrls="registerForm.touxiang?registerForm.touxiang:''"
							@change="touxiangUploadSuccess">
						</uploads>
					</div>
				</div>
				<div class="list_item">
					<div class="list_label">性别：</div>
					<el-select
						class="list_sel"
						v-model="registerForm.xingbie"
						placeholder="请选择性别"
						>
						<el-option v-for="item in yonghuxingbieLists" :label="item" :value="item"></el-option>
					</el-select>
				</div>
				<div class="list_item list_item-with-error">
					<div class="list_label">联系电话：</div>
					<div class="list_inp_wrap">
						<el-input class="list_inp"
							 v-model="registerForm.lianxidianhua"
							 placeholder="请输入联系电话"
							 type="text"
							 @blur="debouncedCheckPhone"
							/>
						<div v-if="phoneError" class="field-error">{{ phoneError }}</div>
					</div>
				</div>
			</div>

      <div class="register-login-row">
          <div class="back" @click="close">已有账号，直接登录</div>
        <el-button class="register" @click="handleRegister">注册</el-button>
        
      </div>
    </div>
  </div>
	</div>
</template>
<script setup>
	import {
		ref,
		watch,
		getCurrentInstance,
		onMounted,
		onBeforeUnmount,
	} from 'vue';
	import { useRoute } from 'vue-router';
	import { checkPasswordStrength, RULE_NAMES } from '@/utils/passwordStrength';
	import { checkAccountExist, checkPhoneExist } from '@/utils/registerApi';

	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const route = useRoute();
	const PHONE_REG = /^1[3-9]\d{9}$/;

	// ===== 1. 表单数据（必须最先声明）=====
	const registerForm = ref({
		xingbie: '',
	});
	const tableName = ref('yonghu');

	// ===== 2. 错误状态 =====
	const accountError = ref('');
	const phoneError = ref('');

	// ===== 3. 密码强度 =====
	const strengthResult = ref(checkPasswordStrength(''));
	const ruleNames = RULE_NAMES;
	const projectName = context?.$project?.projectName || '';

	// ===== 4. 防抖定时器（用于卸载清理）=====
	let accountTimer = null;
	let phoneTimer = null;

	// ===== 5. 校验逻辑（带异常捕获）=====
	const doCheckAccount = () => {
		accountError.value = '';
		const v = registerForm.value?.yonghuzhanghao?.trim();
		if (!v) return;
		try {
			checkAccountExist(v)
				.then(res => {
					if (res?.data?.exists) accountError.value = '❌ 账号已存在，请更换';
				})
				.catch(() => {});
		} catch (e) {
			console.warn('账号校验异常:', e);
		}
	};
	const doCheckPhone = () => {
		phoneError.value = '';
		const v = registerForm.value?.lianxidianhua?.trim();
		if (!v || !PHONE_REG.test(v)) return;
		try {
			checkPhoneExist(v)
				.then(res => {
					if (res?.data?.exists) phoneError.value = '❌ 该手机号已注册';
				})
				.catch(() => {});
		} catch (e) {
			console.warn('手机号校验异常:', e);
		}
	};

	const debouncedCheckAccount = () => {
		if (accountTimer) clearTimeout(accountTimer);
		accountTimer = setTimeout(doCheckAccount, 500);
	};
	const debouncedCheckPhone = () => {
		if (phoneTimer) clearTimeout(phoneTimer);
		phoneTimer = setTimeout(doCheckPhone, 500);
	};

	// ===== 6. Watch（确保 registerForm 已声明）=====
	watch(() => registerForm.value?.yonghuzhanghao, () => { accountError.value = ''; });
	watch(() => registerForm.value?.lianxidianhua, () => { phoneError.value = ''; });
	watch(() => registerForm.value?.mima, (val) => {
		strengthResult.value = checkPasswordStrength(val || '');
	}, { immediate: true });

	// ===== 7. 卸载清理 =====
	onBeforeUnmount(() => {
		if (accountTimer) clearTimeout(accountTimer);
		if (phoneTimer) clearTimeout(phoneTimer);
	});

	// ===== 8. 其他 =====
	const yonghuxingbieLists = ref([]);
	const getUUID = () => new Date().getTime();
	const init = () => {
		yonghuxingbieLists.value = '男,女'.split(',');
	};
	const touxiangUploadSuccess = (fileUrls) => {
		registerForm.value.touxiang = fileUrls;
	};

	//注册按钮
	const handleRegister = async () => {
		let url = tableName.value +"/register";
		if((!registerForm.value.yonghuzhanghao)){
			context?.$toolUtil.message(`用户账号不能为空`,'error')
			return false
		}
		const accountRes = await checkAccountExist(registerForm.value.yonghuzhanghao).catch(() => ({ data: {} }))
		if (accountRes?.data?.exists) {
			context?.$toolUtil.message('账号已存在，请更换','error')
			return false
		}
		if((!registerForm.value.mima)){
			context?.$toolUtil.message(`密码不能为空`,'error')
			return false
		}
		if(registerForm.value.mima!=registerForm.value.mima2){
			context?.$toolUtil.message('两次密码输入不一致','error')
			return false
		}
		if(registerForm.value.touxiang!=null){
			registerForm.value.touxiang = registerForm.value.touxiang.replace(new RegExp(context?.$config.url,"g"),"");
		}
		if(registerForm.value.lianxidianhua&&(!context?.$toolUtil.isMobile(registerForm.value.lianxidianhua))){
			context?.$toolUtil.message(`联系电话应输入手机格式`,'error')
			return false
		}
		if (registerForm.value.lianxidianhua) {
			const phoneRes = await checkPhoneExist(registerForm.value.lianxidianhua).catch(() => ({ data: {} }))
			if (phoneRes?.data?.exists) {
				context?.$toolUtil.message('该手机号已注册','error')
				return false
			}
		}
		context?.$http({
			url:url,
			method:'post',
			data:registerForm.value
		}).then(res=>{
			context?.$toolUtil.message('注册成功','success', obj=>{
				context?.$router.push({
					path: "/login"
				});
			})
		})
	}
	//返回登录
	const close = () => {
		context?.$router.push({
			path: "/login"
		});
	}
	init()
	onMounted(()=>{

	})
</script>
<style lang="scss">
	.register_view {
        background-image: url("http://clfile.zggen.cn/20251224/fff024e959fa46e6b3de5612216eeaa1.webp")!important;
	}
.register_view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  position: relative;
  overflow: hidden;
  background-size: 100% 100%;
  background-attachment: fixed;
}

.register_view .inner {background: none;width: 500px;display: flex;justify-content: center;align-items: center;margin-left: 10%;}

.register_view .form {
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

.register_view .projectName {
  font-size: 24px;
  font-weight: 700;
  width: 100%;
  text-align: center;
}

.register_view .register_form {
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 20px;
  padding: 0;
  width: 100%;
}

.register_view .list_item {
  display: flex;
  align-items: center;
  border: 1px solid #000;
  border-radius: 6px;
  padding: 12px;
  background: #f8f8f8;

  &:hover{
    border-color:var(--btn-bg-color-);
  }
}
.register_view .list_item-with-error .list_inp_wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.register_view .list_label {
  min-width: 100px;
  text-align: center;
  color: var(--theme);
}

.register_view .list_code {
  display: flex;
}

.register_view .list_code_item {
  display: flex;
  gap: 20px;
}

.register_view .register-login-row{
      width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
}
.register_view .register {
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
}

.register_view .back {
  width: 50%;
  margin: 20px auto;
}

.register_view .el-input__wrapper {
  background-color: transparent;
  border: none;
  box-shadow: none;
}
.register_view .el-select__wrapper{
    background-color: transparent;
}

.register_view .el-select__wrapper {
  box-shadow: none !important;
}

/* 密碼強度提示器 - 用戶端 */
.register_view .password-strength-wrap {
  margin-top: -12px;
  margin-bottom: 8px;
  padding-left: 100px;
}
.register_view .password-strength-bar {
  display: flex;
  gap: 4px;
  margin-bottom: 6px;
}
.register_view .password-strength-bar .strength-segment {
  flex: 1;
  height: 4px;
  border-radius: 2px;
  transition: background-color 0.2s;
}
.register_view .password-strength-bar .strength-segment.active {
  transition: background-color 0.2s;
}
.register_view .strength-label {
  font-size: 12px;
  margin-bottom: 6px;
}
.register_view .strength-rules {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  font-size: 12px;
  color: #999;
}
.register_view .strength-rules .rule-item.passed {
  color: #13ce66;
}

.register_view .field-error {
  margin-top: 4px;
  font-size: 12px;
  color: #ff4949;
}

</style>