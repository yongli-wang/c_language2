package com.cl.dao;

import com.cl.entity.ExampaperEntity;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.ExampaperView;


/**
 * C语言题库
 * 
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface ExampaperDao extends BaseMapper<ExampaperEntity> {
	
	List<ExampaperView> selectListView(@Param("ew") QueryWrapper<ExampaperEntity> wrapper);

	List<ExampaperView> selectListView(@Param("page")Page page,@Param("ew") QueryWrapper<ExampaperEntity> wrapper);
	
	ExampaperView selectView(@Param("ew") QueryWrapper<ExampaperEntity> wrapper);


}
