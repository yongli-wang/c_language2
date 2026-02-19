package com.cl.dao;

import com.cl.entity.ForumReportEntity;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.ForumReportView;


/**
 * 论坛举报
 * 
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface ForumReportDao extends BaseMapper<ForumReportEntity> {
	
	List<ForumReportView> selectListView(@Param("ew") QueryWrapper<ForumReportEntity> wrapper);

	List<ForumReportView> selectListView(@Param("page")Page page,@Param("ew") QueryWrapper<ForumReportEntity> wrapper);
	
	ForumReportView selectView(@Param("ew") QueryWrapper<ForumReportEntity> wrapper);


}
