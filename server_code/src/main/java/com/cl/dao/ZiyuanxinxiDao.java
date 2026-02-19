package com.cl.dao;

import com.cl.entity.ZiyuanxinxiEntity;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.ZiyuanxinxiView;


/**
 * 资源信息
 * 
 * @author 
 * @email 
 * @date 2026-01-23 17:50:32
 */
public interface ZiyuanxinxiDao extends BaseMapper<ZiyuanxinxiEntity> {
	
	List<ZiyuanxinxiView> selectListView(@Param("ew") QueryWrapper<ZiyuanxinxiEntity> wrapper);

	List<ZiyuanxinxiView> selectListView(@Param("page")Page page,@Param("ew") QueryWrapper<ZiyuanxinxiEntity> wrapper);
	
	ZiyuanxinxiView selectView(@Param("ew") QueryWrapper<ZiyuanxinxiEntity> wrapper);


    List<Map<String, Object>> selectValue(@Param("params") Map<String, Object> params,@Param("ew") QueryWrapper<ZiyuanxinxiEntity> wrapper);

    List<Map<String, Object>> selectTimeStatValue(@Param("params") Map<String, Object> params,@Param("ew") QueryWrapper<ZiyuanxinxiEntity> wrapper);

    List<Map<String, Object>> selectGroup(@Param("params") Map<String, Object> params,@Param("ew") QueryWrapper<ZiyuanxinxiEntity> wrapper);



}
