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

import com.cl.entity.DiscussziyuanxinxiEntity;
import com.cl.entity.view.DiscussziyuanxinxiView;

import com.cl.service.DiscussziyuanxinxiService;
import com.cl.service.TokenService;
import java.io.IOException;

/**
 * 资源信息评论表
 * 后端接口
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
@RestController
@RequestMapping("/discussziyuanxinxi")
public class DiscussziyuanxinxiController {
    @Autowired
    private DiscussziyuanxinxiService discussziyuanxinxiService;







    /**
     * 后台列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,DiscussziyuanxinxiEntity discussziyuanxinxi,
        HttpServletRequest request){
        QueryWrapper<DiscussziyuanxinxiEntity> ew = new QueryWrapper<DiscussziyuanxinxiEntity>();



        PageUtils page = discussziyuanxinxiService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, discussziyuanxinxi), params), params));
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
    public R list(@RequestParam Map<String, Object> params,DiscussziyuanxinxiEntity discussziyuanxinxi,
		HttpServletRequest request){
        QueryWrapper<DiscussziyuanxinxiEntity> ew = new QueryWrapper<DiscussziyuanxinxiEntity>();

		PageUtils page = discussziyuanxinxiService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, discussziyuanxinxi), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }

	/**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( DiscussziyuanxinxiEntity discussziyuanxinxi){
       	QueryWrapper<DiscussziyuanxinxiEntity> ew = new QueryWrapper<DiscussziyuanxinxiEntity>();
      	ew.allEq(MPUtil.allEQMapPre( discussziyuanxinxi, MPUtil.camelToSnake("discussziyuanxinxi")));
        return R.ok().put("data", discussziyuanxinxiService.selectListView(ew));
    }

	 /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(DiscussziyuanxinxiEntity discussziyuanxinxi){
        QueryWrapper< DiscussziyuanxinxiEntity> ew = new QueryWrapper< DiscussziyuanxinxiEntity>();
 		ew.allEq(MPUtil.allEQMapPre( discussziyuanxinxi, MPUtil.camelToSnake("discussziyuanxinxi")));
		DiscussziyuanxinxiView discussziyuanxinxiView =  discussziyuanxinxiService.selectView(ew);
		return R.ok("查询资源信息评论表成功").put("data", discussziyuanxinxiView);
    }

    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        DiscussziyuanxinxiEntity discussziyuanxinxi = discussziyuanxinxiService.getById(id);
		discussziyuanxinxi = discussziyuanxinxiService.selectView(new QueryWrapper<DiscussziyuanxinxiEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(discussziyuanxinxi,deSens);
        return R.ok().put("data", discussziyuanxinxi);
    }

    /**
     * 前端详情
     */
	@IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        DiscussziyuanxinxiEntity discussziyuanxinxi = discussziyuanxinxiService.getById(id);
		discussziyuanxinxi = discussziyuanxinxiService.selectView(new QueryWrapper<DiscussziyuanxinxiEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(discussziyuanxinxi,deSens);
        return R.ok().put("data", discussziyuanxinxi);
    }




    /**
     * 后端保存
     */
    @RequestMapping("/save")
    @SysLog("新增资源信息评论表")
    public R save(@RequestBody DiscussziyuanxinxiEntity discussziyuanxinxi, HttpServletRequest request){
        //ValidatorUtils.validateEntity(discussziyuanxinxi);
        discussziyuanxinxiService.save(discussziyuanxinxi);
        return R.ok().put("data",discussziyuanxinxi.getId());
    }

    /**
     * 前端保存
     */
    @SysLog("新增资源信息评论表")
    @RequestMapping("/add")
    public R add(@RequestBody DiscussziyuanxinxiEntity discussziyuanxinxi, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(discussziyuanxinxi);
        discussziyuanxinxiService.save(discussziyuanxinxi);
        return R.ok();
    }
     /**
     * 获取用户密保
     */
    @RequestMapping("/security")
    @IgnoreAuth
    public R security(@RequestParam String username){
        DiscussziyuanxinxiEntity discussziyuanxinxi = discussziyuanxinxiService.getOne(new QueryWrapper<DiscussziyuanxinxiEntity>().eq("", username));
        return R.ok().put("data", discussziyuanxinxi);
    }


    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    @IgnoreAuth
    public R update(@RequestBody DiscussziyuanxinxiEntity discussziyuanxinxi, HttpServletRequest request){
        //ValidatorUtils.validateEntity(discussziyuanxinxi);
        discussziyuanxinxiService.updateById(discussziyuanxinxi);//全部更新
        return R.ok();
    }





    /**
     * 删除
     */
    @RequestMapping("/delete")
    @SysLog("删除资源信息评论表")
    public R delete(@RequestBody Long[] ids){
        discussziyuanxinxiService.removeBatchByIds(Arrays.asList(ids));
        return R.ok();
    }

    
	/**
     * 前端智能排序
     */
	@IgnoreAuth
    @RequestMapping("/autoSort")
    public R autoSort(@RequestParam Map<String, Object> params,DiscussziyuanxinxiEntity discussziyuanxinxi, HttpServletRequest request,String pre){
        QueryWrapper<DiscussziyuanxinxiEntity> ew = new QueryWrapper<DiscussziyuanxinxiEntity>();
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
		PageUtils page = discussziyuanxinxiService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, discussziyuanxinxi), params), params));
        return R.ok().put("data", page);
    }








}
