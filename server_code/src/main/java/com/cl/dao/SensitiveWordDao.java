package com.cl.dao;

import com.cl.entity.SensitiveWordEntity;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.SensitiveWordView;


/**
 * 敏感词
 * 
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface SensitiveWordDao extends BaseMapper<SensitiveWordEntity> {
	
	List<SensitiveWordView> selectListView(@Param("ew") QueryWrapper<SensitiveWordEntity> wrapper);

	List<SensitiveWordView> selectListView(@Param("page")Page page,@Param("ew") QueryWrapper<SensitiveWordEntity> wrapper);
	
	SensitiveWordView selectView(@Param("ew") QueryWrapper<SensitiveWordEntity> wrapper);


}
