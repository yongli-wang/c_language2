package com.cl.controller;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.text.ParseException;
import java.util.*;
import java.lang.*;
import java.math.*;
import java.util.stream.Collectors;
import jakarta.servlet.http.HttpServletRequest;

import com.cl.entity.TokenEntity;
import com.cl.utils.*;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.core.conditions.update.UpdateWrapper;
import com.cl.annotation.IgnoreAuth;
import com.cl.annotation.SysLog;

import com.cl.entity.JiaoshiEntity;
import com.cl.entity.view.JiaoshiView;

import com.cl.service.JiaoshiService;
import com.cl.service.TokenService;
import java.io.IOException;

/**
 * 教师
 * 后端接口
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
@RestController
@RequestMapping("/jiaoshi")
public class JiaoshiController {
    @Autowired
    private JiaoshiService jiaoshiService;



	@Autowired
	private TokenService tokenService;
	
	/**
	 * 登录
	 */
	@IgnoreAuth
	@RequestMapping(value = "/login")
	public R login(String username, String password, String captcha, HttpServletRequest request) {
		JiaoshiEntity u = jiaoshiService.getOne(new QueryWrapper<JiaoshiEntity>().eq("jiaoshigonghao", username));
        if(u==null || !u.getMima().equals(password)) {
            return R.error("账号或密码不正确");
        }
        if(!"是".equals(u.getSfsh())) return R.error("账号已锁定，请联系管理员审核。");
		String token = tokenService.generateToken(u.getId(), username,"jiaoshi",  "管理员" );
		return R.ok().put("token", token);
	}



	/**
	 * 检查工号是否已存在（前端实时校验用）
	 */
	@IgnoreAuth
	@PostMapping("/checkWorkId")
	public R checkWorkIdExist(@RequestBody Map<String, String> payload) {
		String jiaoshigonghao = payload != null ? payload.get("jiaoshigonghao") : null;
		boolean exists = jiaoshigonghao != null && !jiaoshigonghao.trim().isEmpty()
			&& jiaoshiService.count(new QueryWrapper<JiaoshiEntity>().eq("jiaoshigonghao", jiaoshigonghao.trim())) > 0;
		return R.ok().put("exists", exists);
	}

	/**
	 * 检查联系电话是否已存在（前端实时校验用）
	 */
	@IgnoreAuth
	@PostMapping("/checkPhone")
	public R checkPhoneExist(@RequestBody Map<String, String> payload) {
		String lianxidianhua = payload != null ? payload.get("lianxidianhua") : null;
		boolean exists = lianxidianhua != null && !lianxidianhua.trim().isEmpty()
			&& jiaoshiService.count(new QueryWrapper<JiaoshiEntity>().eq("lianxidianhua", lianxidianhua.trim())) > 0;
		return R.ok().put("exists", exists);
	}

	/**
     * 注册
     */
	@IgnoreAuth
    @RequestMapping("/register")
    public R register(@RequestBody JiaoshiEntity jiaoshi){
    	//ValidatorUtils.validateEntity(jiaoshi);
        JiaoshiEntity u = jiaoshiService.getOne(new QueryWrapper<JiaoshiEntity>().eq("jiaoshigonghao", jiaoshi.getJiaoshigonghao()));
        if(u!=null) {
			return R.error("工号已存在");
		}
		if (jiaoshi.getLianxidianhua() != null && !jiaoshi.getLianxidianhua().trim().isEmpty()) {
			long phoneCount = jiaoshiService.count(new QueryWrapper<JiaoshiEntity>().eq("lianxidianhua", jiaoshi.getLianxidianhua().trim()));
			if (phoneCount > 0) {
				return R.error("手机号已注册为教师");
			}
		}
		Long uId = new Date().getTime();
		jiaoshi.setId(uId);
        jiaoshiService.save(jiaoshi);
        return R.ok();
    }


	/**
	 * 退出
	 */
	@RequestMapping("/logout")
	public R logout(HttpServletRequest request) {
		request.getSession().invalidate();
		return R.ok("退出成功");
	}

	/**
     * 获取用户的session用户信息
     */
    @RequestMapping("/session")
    public R getCurrUser(HttpServletRequest request){
    	Long id = (Long)request.getSession().getAttribute("userId");
        return R.ok().put("data", jiaoshiService.selectView(new QueryWrapper<JiaoshiEntity>().eq("id", id)));
    }

    /**
     * 密码重置
     */
    @IgnoreAuth
	@RequestMapping(value = "/resetPass")
    public R resetPass(String username, HttpServletRequest request){
    	JiaoshiEntity u = jiaoshiService.getOne(new QueryWrapper<JiaoshiEntity>().eq("jiaoshigonghao", username));
    	if(u==null) {
    		return R.error("账号不存在");
    	}
        u.setMima("123456");
        jiaoshiService.updateById(u);
        return R.ok("密码已重置为：123456");
    }




    /**
     * 后台列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,JiaoshiEntity jiaoshi,
        HttpServletRequest request){
        QueryWrapper<JiaoshiEntity> ew = new QueryWrapper<JiaoshiEntity>();



        PageUtils page = jiaoshiService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, jiaoshi), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }







    /**
     * 前端列表
     */
	@IgnoreAuth
    @RequestMapping("/list")
    public R list(@RequestParam Map<String, Object> params,JiaoshiEntity jiaoshi,
		HttpServletRequest request){
        QueryWrapper<JiaoshiEntity> ew = new QueryWrapper<JiaoshiEntity>();

		PageUtils page = jiaoshiService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, jiaoshi), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }

	/**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( JiaoshiEntity jiaoshi){
       	QueryWrapper<JiaoshiEntity> ew = new QueryWrapper<JiaoshiEntity>();
      	ew.allEq(MPUtil.allEQMapPre( jiaoshi, MPUtil.camelToSnake("jiaoshi")));
        return R.ok().put("data", jiaoshiService.selectListView(ew));
    }

	 /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(JiaoshiEntity jiaoshi){
        QueryWrapper< JiaoshiEntity> ew = new QueryWrapper< JiaoshiEntity>();
 		ew.allEq(MPUtil.allEQMapPre( jiaoshi, MPUtil.camelToSnake("jiaoshi")));
		JiaoshiView jiaoshiView =  jiaoshiService.selectView(ew);
		return R.ok("查询教师成功").put("data", jiaoshiView);
    }

    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        JiaoshiEntity jiaoshi = jiaoshiService.getById(id);
		jiaoshi = jiaoshiService.selectView(new QueryWrapper<JiaoshiEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(jiaoshi,deSens);
        return R.ok().put("data", jiaoshi);
    }

    /**
     * 前端详情
     */
	@IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        JiaoshiEntity jiaoshi = jiaoshiService.getById(id);
		jiaoshi = jiaoshiService.selectView(new QueryWrapper<JiaoshiEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(jiaoshi,deSens);
        return R.ok().put("data", jiaoshi);
    }




    /**
     * 后端保存
     */
    @RequestMapping("/save")
    @SysLog("新增教师")
    public R save(@RequestBody JiaoshiEntity jiaoshi, HttpServletRequest request){
        //验证字段唯一性，否则返回错误信息
        if(jiaoshiService.count(new QueryWrapper<JiaoshiEntity>().eq("jiaoshigonghao", jiaoshi.getJiaoshigonghao()))>0) {
            return R.error("教师工号已存在");
        }
        //ValidatorUtils.validateEntity(jiaoshi);
        JiaoshiEntity u = jiaoshiService.getOne(new QueryWrapper<JiaoshiEntity>().eq("jiaoshigonghao", jiaoshi.getJiaoshigonghao()));
        if(u!=null) {
            return R.error("用户已存在");
        }
    	jiaoshi.setId(new Date().getTime()+(long)Math.floor(Math.random()*1000));
		jiaoshi.setId(new Date().getTime());
        jiaoshiService.save(jiaoshi);
        return R.ok().put("data",jiaoshi.getId());
    }

    /**
     * 前端保存
     */
    @SysLog("新增教师")
    @RequestMapping("/add")
    public R add(@RequestBody JiaoshiEntity jiaoshi, HttpServletRequest request){
        if(jiaoshiService.count(new QueryWrapper<JiaoshiEntity>().eq("jiaoshigonghao", jiaoshi.getJiaoshigonghao()))>0) {
            return R.error("教师工号已存在");
        }
    	jiaoshi.setId(new Date().getTime()+(long)Math.floor(Math.random()*1000));
    	//ValidatorUtils.validateEntity(jiaoshi);
        JiaoshiEntity u = jiaoshiService.getOne(new QueryWrapper<JiaoshiEntity>().eq("jiaoshigonghao", jiaoshi.getJiaoshigonghao()));
        if(u!=null) {
			return R.error("用户已存在");
		}
		jiaoshi.setId(new Date().getTime());
        jiaoshiService.save(jiaoshi);
        return R.ok();
    }


    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    @SysLog("修改教师")
    public R update(@RequestBody JiaoshiEntity jiaoshi, HttpServletRequest request){
        //ValidatorUtils.validateEntity(jiaoshi);
        jiaoshiService.updateById(jiaoshi);//全部更新
        if(null!=jiaoshi.getJiaoshigonghao())
        {
            // 修改token
            TokenEntity tokenEntity = new TokenEntity();
            tokenEntity.setUsername(jiaoshi.getJiaoshigonghao());
            tokenService.update(tokenEntity, new UpdateWrapper<TokenEntity>().eq("userid", jiaoshi.getId()));
        }
        return R.ok();
    }

    /**
     * 审核
     */
    @RequestMapping("/shBatch")
    @Transactional
    @SysLog("审核教师")
    public R update(@RequestBody Long[] ids, @RequestParam String sfsh, @RequestParam String shhf){
        List<JiaoshiEntity> list = new ArrayList<JiaoshiEntity>();
        for(Long id : ids) {
            JiaoshiEntity jiaoshi = jiaoshiService.getById(id);
            jiaoshi.setSfsh(sfsh);
            jiaoshi.setShhf(shhf);
            list.add(jiaoshi);
        }
        jiaoshiService.updateBatchById(list);
        return R.ok();
    }




    /**
     * 删除
     */
    @RequestMapping("/delete")
    @SysLog("删除教师")
    public R delete(@RequestBody Long[] ids){
        jiaoshiService.removeBatchByIds(Arrays.asList(ids));
        return R.ok();
    }

    








}
