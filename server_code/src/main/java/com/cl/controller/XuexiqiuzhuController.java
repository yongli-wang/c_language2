package com.cl.controller;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.text.ParseException;
import java.util.*;
import java.lang.*;
import java.math.*;
import java.util.stream.Collectors;
import jakarta.servlet.http.HttpServletRequest;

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

import com.cl.entity.XuexiqiuzhuEntity;
import com.cl.entity.view.XuexiqiuzhuView;

import com.cl.service.XuexiqiuzhuService;
import com.cl.service.TokenService;
import java.io.IOException;

/**
 * 学习求助
 * 后端接口
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
@RestController
@RequestMapping("/xuexiqiuzhu")
public class XuexiqiuzhuController {
    @Autowired
    private XuexiqiuzhuService xuexiqiuzhuService;







    /**
     * 后台列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,XuexiqiuzhuEntity xuexiqiuzhu,
        HttpServletRequest request){
        String tableName = request.getSession().getAttribute("tableName").toString();
        if(tableName.equals("yonghu")) {
            xuexiqiuzhu.setYonghuzhanghao((String)request.getSession().getAttribute("username"));
        }
        QueryWrapper<XuexiqiuzhuEntity> ew = new QueryWrapper<XuexiqiuzhuEntity>();



        PageUtils page = xuexiqiuzhuService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, xuexiqiuzhu), params), params));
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
    public R list(@RequestParam Map<String, Object> params,XuexiqiuzhuEntity xuexiqiuzhu,
		HttpServletRequest request){
        QueryWrapper<XuexiqiuzhuEntity> ew = new QueryWrapper<XuexiqiuzhuEntity>();

		PageUtils page = xuexiqiuzhuService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, xuexiqiuzhu), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }

	/**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( XuexiqiuzhuEntity xuexiqiuzhu){
       	QueryWrapper<XuexiqiuzhuEntity> ew = new QueryWrapper<XuexiqiuzhuEntity>();
      	ew.allEq(MPUtil.allEQMapPre( xuexiqiuzhu, MPUtil.camelToSnake("xuexiqiuzhu")));
        return R.ok().put("data", xuexiqiuzhuService.selectListView(ew));
    }

	 /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(XuexiqiuzhuEntity xuexiqiuzhu){
        QueryWrapper< XuexiqiuzhuEntity> ew = new QueryWrapper< XuexiqiuzhuEntity>();
 		ew.allEq(MPUtil.allEQMapPre( xuexiqiuzhu, MPUtil.camelToSnake("xuexiqiuzhu")));
		XuexiqiuzhuView xuexiqiuzhuView =  xuexiqiuzhuService.selectView(ew);
		return R.ok("查询学习求助成功").put("data", xuexiqiuzhuView);
    }

    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        XuexiqiuzhuEntity xuexiqiuzhu = xuexiqiuzhuService.getById(id);
		xuexiqiuzhu = xuexiqiuzhuService.selectView(new QueryWrapper<XuexiqiuzhuEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(xuexiqiuzhu,deSens);
        return R.ok().put("data", xuexiqiuzhu);
    }

    /**
     * 前端详情
     */
	@IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        XuexiqiuzhuEntity xuexiqiuzhu = xuexiqiuzhuService.getById(id);
		xuexiqiuzhu = xuexiqiuzhuService.selectView(new QueryWrapper<XuexiqiuzhuEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(xuexiqiuzhu,deSens);
        return R.ok().put("data", xuexiqiuzhu);
    }




    /**
     * 后端保存
     */
    @RequestMapping("/save")
    @SysLog("新增学习求助")
    public R save(@RequestBody XuexiqiuzhuEntity xuexiqiuzhu, HttpServletRequest request){
        //ValidatorUtils.validateEntity(xuexiqiuzhu);
        xuexiqiuzhuService.save(xuexiqiuzhu);
        return R.ok().put("data",xuexiqiuzhu.getId());
    }

    /**
     * 前端保存
     */
    @SysLog("新增学习求助")
    @RequestMapping("/add")
    public R add(@RequestBody XuexiqiuzhuEntity xuexiqiuzhu, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(xuexiqiuzhu);
        xuexiqiuzhuService.save(xuexiqiuzhu);
        return R.ok();
    }


    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    @SysLog("修改学习求助")
    public R update(@RequestBody XuexiqiuzhuEntity xuexiqiuzhu, HttpServletRequest request){
        //ValidatorUtils.validateEntity(xuexiqiuzhu);
        xuexiqiuzhuService.updateById(xuexiqiuzhu);//全部更新
        return R.ok();
    }





    /**
     * 删除
     */
    @RequestMapping("/delete")
    @SysLog("删除学习求助")
    public R delete(@RequestBody Long[] ids){
        xuexiqiuzhuService.removeBatchByIds(Arrays.asList(ids));
        return R.ok();
    }

    








}
