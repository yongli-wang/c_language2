package com.cl.dao;

import com.cl.entity.YouzhiziyuanEntity;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.YouzhiziyuanView;


/**
 * 优质资源
 * 
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface YouzhiziyuanDao extends BaseMapper<YouzhiziyuanEntity> {
	
	List<YouzhiziyuanView> selectListView(@Param("ew") QueryWrapper<YouzhiziyuanEntity> wrapper);

	List<YouzhiziyuanView> selectListView(@Param("page")Page page,@Param("ew") QueryWrapper<YouzhiziyuanEntity> wrapper);
	
	YouzhiziyuanView selectView(@Param("ew") QueryWrapper<YouzhiziyuanEntity> wrapper);


}
