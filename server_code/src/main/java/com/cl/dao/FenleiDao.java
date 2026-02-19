package com.cl.dao;

import com.cl.entity.FenleiEntity;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.FenleiView;


/**
 * 分类
 * 
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface FenleiDao extends BaseMapper<FenleiEntity> {
	
	List<FenleiView> selectListView(@Param("ew") QueryWrapper<FenleiEntity> wrapper);

	List<FenleiView> selectListView(@Param("page")Page page,@Param("ew") QueryWrapper<FenleiEntity> wrapper);
	
	FenleiView selectView(@Param("ew") QueryWrapper<FenleiEntity> wrapper);


    List<Map<String, Object>> selectValue(@Param("params") Map<String, Object> params,@Param("ew") QueryWrapper<FenleiEntity> wrapper);

    List<Map<String, Object>> selectTimeStatValue(@Param("params") Map<String, Object> params,@Param("ew") QueryWrapper<FenleiEntity> wrapper);

    List<Map<String, Object>> selectGroup(@Param("params") Map<String, Object> params,@Param("ew") QueryWrapper<FenleiEntity> wrapper);



}
