package com.cl.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.FenleiEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.FenleiView;


/**
 * 分类
 *
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface FenleiService extends IService<FenleiEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<FenleiView> selectListView(QueryWrapper<FenleiEntity> wrapper);
   	
   	FenleiView selectView(@Param("ew") QueryWrapper<FenleiEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,QueryWrapper<FenleiEntity> wrapper);
   	

    List<Map<String, Object>> selectValue(Map<String, Object> params,QueryWrapper<FenleiEntity> wrapper);

    List<Map<String, Object>> selectTimeStatValue(Map<String, Object> params,QueryWrapper<FenleiEntity> wrapper);

    List<Map<String, Object>> selectGroup(Map<String, Object> params,QueryWrapper<FenleiEntity> wrapper);



}

