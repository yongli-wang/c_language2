package com.cl.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.YonghuEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.YonghuView;


/**
 * 用户
 *
 * @author 
 * @email 
 * @date 2026-01-23 17:50:32
 */
public interface YonghuService extends IService<YonghuEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<YonghuView> selectListView(QueryWrapper<YonghuEntity> wrapper);
   	
   	YonghuView selectView(@Param("ew") QueryWrapper<YonghuEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,QueryWrapper<YonghuEntity> wrapper);
   	

}

