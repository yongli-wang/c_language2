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

import com.cl.entity.DiscussxuexiqiuzhuEntity;
import com.cl.entity.view.DiscussxuexiqiuzhuView;

import com.cl.service.DiscussxuexiqiuzhuService;
import com.cl.service.TokenService;
import java.io.IOException;

/**
 * 学习求助评论表
 * 后端接口
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
@RestController
@RequestMapping("/discussxuexiqiuzhu")
public class DiscussxuexiqiuzhuController {
    @Autowired
    private DiscussxuexiqiuzhuService discussxuexiqiuzhuService;







    /**
     * 后台列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,DiscussxuexiqiuzhuEntity discussxuexiqiuzhu,
        HttpServletRequest request){
        QueryWrapper<DiscussxuexiqiuzhuEntity> ew = new QueryWrapper<DiscussxuexiqiuzhuEntity>();



        PageUtils page = discussxuexiqiuzhuService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, discussxuexiqiuzhu), params), params));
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
    public R list(@RequestParam Map<String, Object> params,DiscussxuexiqiuzhuEntity discussxuexiqiuzhu,
		HttpServletRequest request){
        QueryWrapper<DiscussxuexiqiuzhuEntity> ew = new QueryWrapper<DiscussxuexiqiuzhuEntity>();

		PageUtils page = discussxuexiqiuzhuService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, discussxuexiqiuzhu), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }

	/**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( DiscussxuexiqiuzhuEntity discussxuexiqiuzhu){
       	QueryWrapper<DiscussxuexiqiuzhuEntity> ew = new QueryWrapper<DiscussxuexiqiuzhuEntity>();
      	ew.allEq(MPUtil.allEQMapPre( discussxuexiqiuzhu, MPUtil.camelToSnake("discussxuexiqiuzhu")));
        return R.ok().put("data", discussxuexiqiuzhuService.selectListView(ew));
    }

	 /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(DiscussxuexiqiuzhuEntity discussxuexiqiuzhu){
        QueryWrapper< DiscussxuexiqiuzhuEntity> ew = new QueryWrapper< DiscussxuexiqiuzhuEntity>();
 		ew.allEq(MPUtil.allEQMapPre( discussxuexiqiuzhu, MPUtil.camelToSnake("discussxuexiqiuzhu")));
		DiscussxuexiqiuzhuView discussxuexiqiuzhuView =  discussxuexiqiuzhuService.selectView(ew);
		return R.ok("查询学习求助评论表成功").put("data", discussxuexiqiuzhuView);
    }

    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        DiscussxuexiqiuzhuEntity discussxuexiqiuzhu = discussxuexiqiuzhuService.getById(id);
		discussxuexiqiuzhu = discussxuexiqiuzhuService.selectView(new QueryWrapper<DiscussxuexiqiuzhuEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(discussxuexiqiuzhu,deSens);
        return R.ok().put("data", discussxuexiqiuzhu);
    }

    /**
     * 前端详情
     */
	@IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        DiscussxuexiqiuzhuEntity discussxuexiqiuzhu = discussxuexiqiuzhuService.getById(id);
		discussxuexiqiuzhu = discussxuexiqiuzhuService.selectView(new QueryWrapper<DiscussxuexiqiuzhuEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(discussxuexiqiuzhu,deSens);
        return R.ok().put("data", discussxuexiqiuzhu);
    }




    /**
     * 后端保存
     */
    @RequestMapping("/save")
    @SysLog("新增学习求助评论表")
    public R save(@RequestBody DiscussxuexiqiuzhuEntity discussxuexiqiuzhu, HttpServletRequest request){
        //ValidatorUtils.validateEntity(discussxuexiqiuzhu);
        discussxuexiqiuzhuService.save(discussxuexiqiuzhu);
        return R.ok().put("data",discussxuexiqiuzhu.getId());
    }

    /**
     * 前端保存
     */
    @SysLog("新增学习求助评论表")
    @RequestMapping("/add")
    public R add(@RequestBody DiscussxuexiqiuzhuEntity discussxuexiqiuzhu, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(discussxuexiqiuzhu);
        discussxuexiqiuzhuService.save(discussxuexiqiuzhu);
        return R.ok();
    }
     /**
     * 获取用户密保
     */
    @RequestMapping("/security")
    @IgnoreAuth
    public R security(@RequestParam String username){
        DiscussxuexiqiuzhuEntity discussxuexiqiuzhu = discussxuexiqiuzhuService.getOne(new QueryWrapper<DiscussxuexiqiuzhuEntity>().eq("", username));
        return R.ok().put("data", discussxuexiqiuzhu);
    }


    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    @IgnoreAuth
    public R update(@RequestBody DiscussxuexiqiuzhuEntity discussxuexiqiuzhu, HttpServletRequest request){
        //ValidatorUtils.validateEntity(discussxuexiqiuzhu);
        discussxuexiqiuzhuService.updateById(discussxuexiqiuzhu);//全部更新
        return R.ok();
    }





    /**
     * 删除
     */
    @RequestMapping("/delete")
    @SysLog("删除学习求助评论表")
    public R delete(@RequestBody Long[] ids){
        discussxuexiqiuzhuService.removeBatchByIds(Arrays.asList(ids));
        return R.ok();
    }

    
	/**
     * 前端智能排序
     */
	@IgnoreAuth
    @RequestMapping("/autoSort")
    public R autoSort(@RequestParam Map<String, Object> params,DiscussxuexiqiuzhuEntity discussxuexiqiuzhu, HttpServletRequest request,String pre){
        QueryWrapper<DiscussxuexiqiuzhuEntity> ew = new QueryWrapper<DiscussxuexiqiuzhuEntity>();
        Map<String, Object> newMap = new HashMap<String, Object>();
        Map<String, Object> param = new HashMap<String, Object>();
		Iterator<Map.Entry<String, Object>> it = param.entrySet().iterator();
		while (it.hasNext()) {
			Map.Entry<String, Object> entry = it.next();
			String key = entry.getKey();
			String newKey = entry.getKey();
			if (pre.endsWith(".")) {
				newMap.put(pre + newKey, entry.getValue());
			} else if (StringUtils.isEmpty(pre)) {
				newMap.put(newKey, entry.getValue());
			} else {
				newMap.put(pre + "." + newKey, entry.getValue());
			}
		}
		params.put("sort", "clicktime");
        params.put("order", "desc");
		PageUtils page = discussxuexiqiuzhuService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, discussxuexiqiuzhu), params), params));
        return R.ok().put("data", page);
    }








}
