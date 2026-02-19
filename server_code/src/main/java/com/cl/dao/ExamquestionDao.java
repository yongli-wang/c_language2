package com.cl.dao;

import com.cl.entity.ExamquestionEntity;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.ExamquestionView;


/**
 * 试题管理
 * 
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface ExamquestionDao extends BaseMapper<ExamquestionEntity> {
	
	List<ExamquestionView> selectListView(@Param("ew") QueryWrapper<ExamquestionEntity> wrapper);

	List<ExamquestionView> selectListView(@Param("page")Page page,@Param("ew") QueryWrapper<ExamquestionEntity> wrapper);
	
	ExamquestionView selectView(@Param("ew") QueryWrapper<ExamquestionEntity> wrapper);


}
