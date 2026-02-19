<template>
	<div class="register_view">
<div class="form" style="z-index: 1;">
    <div class="logo"></div>
    <div class="projectName">{{projectName}}注册</div>
			<div class="register_form">
				<div class="list_item list_item-with-error">
					<div class="list_label">教师工号：</div>
					<div class="list_inp_wrap">
						<el-input class="list_inp"
							 v-model="registerForm.jiaoshigonghao"
							 placeholder="请输入教师工号"
							 type="text"
							 @blur="debouncedCheckWorkId"
							/>
						<div v-if="workIdError" class="field-error">{{ workIdError }}</div>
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
					<div class="list_label">教师姓名：</div>
					<el-input class="list_inp"
						 v-model="registerForm.jiaoshixingming"
						 placeholder="请输入教师姓名"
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
				<div class="list_item">
					<div class="list_label">院校：</div>
					<div class="list_inp school-autocomplete-wrap">
						<el-autocomplete
							v-model="registerForm.yuanxiao"
							:fetch-suggestions="querySearch"
							placeholder="输入院校名称（如：兰州）"
							clearable
							class="school-autocomplete"
							:trigger-on-focus="false"
							@select="handleSchoolSelect"
							@clear="handleSchoolClear"
						>
							<template #default="{ item }">
								<div class="school-suggestion">
									<span class="school-name">{{ item.value }}</span>
								</div>
							</template>
						</el-autocomplete>
						<div class="hint-text">💡 输入"兰"可快速查找兰州高校</div>
					</div>
				</div>
				<div class="list_item">
					<div class="list_label">教授课程：</div>
					<el-input class="list_inp"
						 v-model="registerForm.jiaoshoukecheng"
						 placeholder="请输入教授课程"
						 type="text"
						/>
				</div>
			</div>

    <div class="btn"><el-button class="register" @click="handleRegister">注册</el-button></div>
    <div class="back" @click="close">已有账号，直接登录</div>
    <div class="form-circle1"></div>
    <div class="form-circle2"></div>
</div>
<div class="circle1"></div>
<div class="circle2"></div>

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
	import { universities } from '@/utils/universities';
	import { checkWorkIdExist, checkPhoneExist } from '@/utils/registerApi';

	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const route = useRoute();
	const PHONE_REG = /^1[3-9]\d{9}$/;

	// ===== 1. 表单数据（必须最先声明）=====
	const registerForm = ref({});
	const tableName = ref('jiaoshi');

	// ===== 2. 错误状态 =====
	const workIdError = ref('');
	const phoneError = ref('');

	// ===== 3. 密码强度 =====
	const strengthResult = ref(checkPasswordStrength(''));
	const ruleNames = RULE_NAMES;
	const projectName = context?.$project?.projectName || '';

	// ===== 4. 防抖定时器（用于卸载清理）=====
	let workIdTimer = null;
	let phoneTimer = null;

	// ===== 5. 校验逻辑（带异常捕获）=====
	const doCheckWorkId = () => {
		workIdError.value = '';
		const v = registerForm.value?.jiaoshigonghao?.trim();
		if (!v) return;
		try {
			checkWorkIdExist(v)
				.then(res => {
					if (res?.data?.exists) workIdError.value = '❌ 工号已存在，请确认';
				})
				.catch(() => {});
		} catch (e) {
			console.warn('工号校验异常:', e);
		}
	};
	const doCheckPhone = () => {
		phoneError.value = '';
		const v = registerForm.value?.lianxidianhua?.trim();
		if (!v || !PHONE_REG.test(v)) return;
		try {
			checkPhoneExist(v)
				.then(res => {
					if (res?.data?.exists) phoneError.value = '❌ 该手机号已注册为教师';
				})
				.catch(() => {});
		} catch (e) {
			console.warn('手机号校验异常:', e);
		}
	};

	const debouncedCheckWorkId = () => {
		if (workIdTimer) clearTimeout(workIdTimer);
		workIdTimer = setTimeout(doCheckWorkId, 500);
	};
	const debouncedCheckPhone = () => {
		if (phoneTimer) clearTimeout(phoneTimer);
		phoneTimer = setTimeout(doCheckPhone, 500);
	};

	// ===== 6. Watch（确保 registerForm 已声明）=====
	watch(() => registerForm.value?.jiaoshigonghao, () => { workIdError.value = ''; });
	watch(() => registerForm.value?.lianxidianhua, () => { phoneError.value = ''; });
	watch(() => registerForm.value?.mima, (val) => {
		strengthResult.value = checkPasswordStrength(val || '');
	}, { immediate: true });

	// ===== 7. 院校搜索专用变量（与唯一性校验定时器分离）=====
	const schoolSearchTimer = ref(null);
	const matchedSchools = ref([]);
	const validSchoolSelected = ref(false);

	const querySearch = (queryString, cb) => {
		if (schoolSearchTimer.value) clearTimeout(schoolSearchTimer.value);
		schoolSearchTimer.value = setTimeout(() => {
			if (!queryString || !String(queryString).trim()) {
				matchedSchools.value = [];
				cb([]);
				return;
			}
			const q = String(queryString).trim();
			const results = universities
				.filter(school => school.includes(q))
				.slice(0, 10)
				.map(name => ({ value: name }));
			matchedSchools.value = results;
			cb(results);
		}, 300);
	};
	const handleSchoolSelect = () => {
		validSchoolSelected.value = true
	}
	const handleSchoolClear = () => {
		validSchoolSelected.value = false
		matchedSchools.value = []
	}
	const init=()=>{
	}
    const touxiangUploadSuccess=(fileUrls)=> {
        registerForm.value.touxiang = fileUrls;
    }

	//注册按钮
	const handleRegister = async () => {
		let url = tableName.value +"/register";
		if((!registerForm.value.jiaoshigonghao)){
			context?.$toolUtil.message(`教师工号不能为空`,'error')
			return false
		}
		const workIdRes = await checkWorkIdExist(registerForm.value.jiaoshigonghao).catch(() => ({ data: {} }))
		if (workIdRes?.data?.exists) {
			context?.$toolUtil.message('工号已存在，请确认','error')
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
		if((!registerForm.value.jiaoshixingming)){
			context?.$toolUtil.message(`教师姓名不能为空`,'error')
			return false
		}
		if(!registerForm.value.yuanxiao){
			context?.$toolUtil.message(`请选择院校`,'error')
			return false
		}
		if(!universities.includes(registerForm.value.yuanxiao)){
			context?.$toolUtil.message(`请从下拉列表选择有效院校`,'error')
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
				context?.$toolUtil.message('该手机号已注册为教师','error')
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
	onBeforeUnmount(() => {
		if (schoolSearchTimer.value) clearTimeout(schoolSearchTimer.value);
		if (workIdTimer) clearTimeout(workIdTimer);
		if (phoneTimer) clearTimeout(phoneTimer);
	});
</script>
<style lang="scss">
	.register_view {
        background-image: url("http://clfile.zggen.cn/20250912/9d4da88b16f643c0854a963969237413.jpg")!important;
	}
.register_view {
    background:url(http://clfile.zggen.cn/20250912/9d4da88b16f643c0854a963969237413.jpg) no-repeat center top / cover;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    padding:50px;
}

.register_view .form {
    background: rgba(255,255,255,.98);
    width: 698px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    padding: 20px 60px 20px 60px;
    border-radius: 20px;
    position: relative;
    overflow: hidden;
    text-align: center;
    border: 0px solid #DDA0DD;
}

.register_view .projectName {
    font-size: 22px;
    color: var(--theme);
    font-weight: 700;
    width: 100%;
    text-align: center;
    margin-top: 20px;
    text-shadow: 0px 0px 0px rgba(0, 0, 0, 0.3);
}
.register_view .logo {
    background: url(http://clfile.zggen.cn/20250725/889d208e5ddd4107bce6600713cdf6d1.webp);
    background-size: 100% 100%;
    width: 80px;
    height: 80px;
    animation: float 3s ease-in-out infinite;
    margin: 0 auto;
    display: none;
}
@keyframes float{
     0%,  100% {
        transform: translateY(0);
    }
     50% {
        transform: translateY(-10px);
    }
}

.register_view .register_form {
    text-align: left;
    display: flex;
    flex-direction: column;
    margin-top: 40px;
    padding: 0 0px;
}

.register_view .list_item {
    display: flex;
    align-items: center;
    margin-bottom: 20px;
}

.register_view .list_label {
    width: 130px;
    text-align: right;
    font-size: 16px;
}

.register_view .list_item .list_inp{
    flex: 1;
    font-size: 16px;
}
.register_view .list_item .el-select{
    flex: 1;
    font-size: 16px;
}
.register_view .list_item .list_date{
    flex: 1;
    font-size: 16px;
}

.register_view .list_code {
    display: flex;
}
.register_view .list_code .list_code_btn{
    background: #fff;
    color: #333;
    border-radius: 10px;
    border: 1px solid #d1d5db;
    height: var(--input-height);
    line-height: var(--input-height);
    font-size: 16px;
}

.register_view .list_item .el-input__wrapper {
    width: 100%;
    border: none;
    outline: none;
    box-shadow: none!important;
    padding: 0;
    background: none!important;
}

.register_view .list_item .el-input__inner {
    background: #fff;
    height: var(--input-height);
    line-height: var(--input-height);
    border: 1px solid #d1d5db;
    padding: 0 10px;
    border-radius: 6px;
    font-size: 16px;
}
.register_view .list_item .el-input__inner:focus {
    border: 1px solid #d1d5db;
}

.register_view .list_item .list_date{
    background: #fff;
    height: var(--input-height);
    line-height: var(--input-height);
    border: 1px solid #d1d5db;
    padding: 0 10px;
    border-radius: 6px;
}
.register_view .list_item .list_date .el-input__inner {
    background:none;
    height: var(--input-height);
    line-height: var(--input-height);
    border: 0px solid rgba(193,42,49,0.3);
    padding: 0 0px;
    border-radius: 0px;
}
.register_view .list_item .list_date .el-input__inner:focus {
    border: 0px solid rgba(193,42,49,1);
}

.register_view .list_item .el-select .el-select__wrapper{
    background: #fff;
    height: var(--input-height);
    line-height:var(--input-height);
    box-shadow:none;
    border: 1px solid #d1d5db;
    padding: 0 10px;
    border-radius: 6px;
    font-size: 16px;
}
.register_view .list_item .el-select .el-select__wrapper:focus {
    border: 2px solid rgba(193,42,49,1);
}

.register_view .list_code_item {
    width: 100%;
    display: flex;
    gap: 20px;
    flex:1;
}

.el-upload-list--picture-card {
    --el-upload-list-picture-card-size: 80px;
}
.el-upload--picture-card {
    --el-upload-picture-card-size: 80px;
}
.el-upload__tip {
    color: var(--el-text-color-regular);
    font-size: 16px;
    margin-top: 8px;
}
.el-radio__input.is-checked .el-radio__inner {
    background: var(--theme);
    border-color: var(--theme);
}
.el-radio__input.is-checked+.el-radio__label {
    color: var(--theme);
}
.el-upload-dragger .el-upload__text em {
    color: var(--theme);
}
.el-checkbox__input.is-checked+.el-checkbox__label {
    color: var(--theme);
}

.register_view .list_item .el-upload {
    --el-upload-dragger-padding-horizontal: 10px;
    --el-upload-dragger-padding-vertical: 10px;
}
.register_view .list_item .el-upload-dragger{
    border: 1px solid #ddd;
    padding: 0 10px 10px;
}
.register_view .list_item .el-upload-dragger .el-icon--upload {
    color: var(--el-text-color-placeholder);
    font-size: 60px;
    line-height: 1;
    margin-bottom:0px;
}

.el-checkbox__input.is-checked .el-checkbox__inner {
    background-color: var(--theme);
    border-color: var(--theme);
}

.register_view .btn{
    width: 100%;
    padding-left: 130px;
}
.register_view .btn .register {
    background: #253239;
    border: none;
    color: #fff;
    width: 100%;
    margin-top: 10px;
    height: 50px;
    font-size: 18px;
    border-radius: 8px;
}

.register_view .back {
    width: 100%;
    padding-left: 130px;
    margin: 20px auto;
    font-size: 16px;
    color: #666;
}

/* 密码强度提示器 - 管理端 */
.register_view .password-strength-wrap {
  margin-top: -16px;
  margin-bottom: 12px;
  padding-left: 130px;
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

/* 院校 Autocomplete */
.register_view .school-autocomplete-wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.register_view .school-autocomplete {
  width: 100%;
}
.register_view .school-autocomplete .el-input__wrapper {
  background: #fff;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  padding: 0 10px;
  min-height: var(--input-height, 40px);
}
.register_view .school-suggestion {
  padding: 8px 12px;
  display: flex;
  align-items: center;
  font-size: 14px;
}
.register_view .school-name {
  font-weight: 500;
}
.register_view .school-suggestion:hover {
  background-color: #ecf5ff;
  color: #409eff;
}
.register_view .hint-text {
  margin-top: 4px;
  font-size: 12px;
  color: #909399;
}

.register_view .list_item-with-error .list_inp_wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.register_view .field-error {
  margin-top: 4px;
  font-size: 12px;
  color: #ff4949;
}

</style>