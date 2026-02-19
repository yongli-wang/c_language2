package com.cl.dao;

import com.cl.entity.ForumTypeEntity;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.ForumTypeView;


/**
 * 论坛类型
 * 
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface ForumTypeDao extends BaseMapper<ForumTypeEntity> {
	
	List<ForumTypeView> selectListView(@Param("ew") QueryWrapper<ForumTypeEntity> wrapper);

	List<ForumTypeView> selectListView(@Param("page")Page page,@Param("ew") QueryWrapper<ForumTypeEntity> wrapper);
	
	ForumTypeView selectView(@Param("ew") QueryWrapper<ForumTypeEntity> wrapper);


}
