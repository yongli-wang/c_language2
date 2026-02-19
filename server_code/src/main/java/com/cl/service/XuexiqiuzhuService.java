package com.cl.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.XuexiqiuzhuEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.XuexiqiuzhuView;


/**
 * 学习求助
 *
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface XuexiqiuzhuService extends IService<XuexiqiuzhuEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<XuexiqiuzhuView> selectListView(QueryWrapper<XuexiqiuzhuEntity> wrapper);
   	
   	XuexiqiuzhuView selectView(@Param("ew") QueryWrapper<XuexiqiuzhuEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,QueryWrapper<XuexiqiuzhuEntity> wrapper);
   	

}

