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

import com.cl.entity.YouzhiziyuanEntity;
import com.cl.entity.view.YouzhiziyuanView;

import com.cl.service.YouzhiziyuanService;
import com.cl.service.TokenService;
import java.io.IOException;

/**
 * 优质资源
 * 后端接口
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
@RestController
@RequestMapping("/youzhiziyuan")
public class YouzhiziyuanController {
    @Autowired
    private YouzhiziyuanService youzhiziyuanService;







    /**
     * 后台列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,YouzhiziyuanEntity youzhiziyuan,
        HttpServletRequest request){
        String tableName = request.getSession().getAttribute("tableName").toString();
        if(tableName.equals("jiaoshi")) {
            youzhiziyuan.setJiaoshigonghao((String)request.getSession().getAttribute("username"));
        }
        QueryWrapper<YouzhiziyuanEntity> ew = new QueryWrapper<YouzhiziyuanEntity>();



        PageUtils page = youzhiziyuanService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, youzhiziyuan), params), params));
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
    public R list(@RequestParam Map<String, Object> params,YouzhiziyuanEntity youzhiziyuan,
		HttpServletRequest request){
        QueryWrapper<YouzhiziyuanEntity> ew = new QueryWrapper<YouzhiziyuanEntity>();

		PageUtils page = youzhiziyuanService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, youzhiziyuan), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }

	/**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( YouzhiziyuanEntity youzhiziyuan){
       	QueryWrapper<YouzhiziyuanEntity> ew = new QueryWrapper<YouzhiziyuanEntity>();
      	ew.allEq(MPUtil.allEQMapPre( youzhiziyuan, MPUtil.camelToSnake("youzhiziyuan")));
        return R.ok().put("data", youzhiziyuanService.selectListView(ew));
    }

	 /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(YouzhiziyuanEntity youzhiziyuan){
        QueryWrapper< YouzhiziyuanEntity> ew = new QueryWrapper< YouzhiziyuanEntity>();
 		ew.allEq(MPUtil.allEQMapPre( youzhiziyuan, MPUtil.camelToSnake("youzhiziyuan")));
		YouzhiziyuanView youzhiziyuanView =  youzhiziyuanService.selectView(ew);
		return R.ok("查询优质资源成功").put("data", youzhiziyuanView);
    }

    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        YouzhiziyuanEntity youzhiziyuan = youzhiziyuanService.getById(id);
		youzhiziyuan = youzhiziyuanService.selectView(new QueryWrapper<YouzhiziyuanEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(youzhiziyuan,deSens);
        return R.ok().put("data", youzhiziyuan);
    }

    /**
     * 前端详情
     */
	@IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        YouzhiziyuanEntity youzhiziyuan = youzhiziyuanService.getById(id);
		youzhiziyuan = youzhiziyuanService.selectView(new QueryWrapper<YouzhiziyuanEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(youzhiziyuan,deSens);
        return R.ok().put("data", youzhiziyuan);
    }




    /**
     * 后端保存
     */
    @RequestMapping("/save")
    @SysLog("新增优质资源")
    public R save(@RequestBody YouzhiziyuanEntity youzhiziyuan, HttpServletRequest request){
        //ValidatorUtils.validateEntity(youzhiziyuan);
        youzhiziyuanService.save(youzhiziyuan);
        return R.ok().put("data",youzhiziyuan.getId());
    }

    /**
     * 前端保存
     */
    @SysLog("新增优质资源")
    @RequestMapping("/add")
    public R add(@RequestBody YouzhiziyuanEntity youzhiziyuan, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(youzhiziyuan);
        youzhiziyuanService.save(youzhiziyuan);
        return R.ok();
    }


    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    @SysLog("修改优质资源")
    public R update(@RequestBody YouzhiziyuanEntity youzhiziyuan, HttpServletRequest request){
        //ValidatorUtils.validateEntity(youzhiziyuan);
        youzhiziyuanService.updateById(youzhiziyuan);//全部更新
        return R.ok();
    }





    /**
     * 删除
     */
    @RequestMapping("/delete")
    @SysLog("删除优质资源")
    public R delete(@RequestBody Long[] ids){
        youzhiziyuanService.removeBatchByIds(Arrays.asList(ids));
        return R.ok();
    }

    






    /**
     * 总数量
     */
    @RequestMapping("/count")
    public R count(@RequestParam Map<String, Object> params,YouzhiziyuanEntity youzhiziyuan, HttpServletRequest request){
        String tableName = request.getSession().getAttribute("tableName").toString();
        if(tableName.equals("jiaoshi")) {
            youzhiziyuan.setJiaoshigonghao((String)request.getSession().getAttribute("username"));
        }
        QueryWrapper<YouzhiziyuanEntity> ew = new QueryWrapper<YouzhiziyuanEntity>();
    long count = youzhiziyuanService.count(MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, youzhiziyuan), params), params));
        return R.ok().put("data", count);
    }


}
