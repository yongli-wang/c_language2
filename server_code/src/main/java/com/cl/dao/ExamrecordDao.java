package com.cl.dao;

import com.cl.entity.ExamrecordEntity;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.ExamrecordView;


/**
 * 考试记录
 * 
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface ExamrecordDao extends BaseMapper<ExamrecordEntity> {
	
	List<ExamrecordView> selectListView(@Param("ew") QueryWrapper<ExamrecordEntity> wrapper);

	List<ExamrecordView> selectListView(@Param("page")Page page,@Param("ew") QueryWrapper<ExamrecordEntity> wrapper);
	
	ExamrecordView selectView(@Param("ew") QueryWrapper<ExamrecordEntity> wrapper);

    List<ExamrecordView> selectGroupBy(@Param("page")Page page,@Param("ew") QueryWrapper<ExamrecordEntity> wrapper);

    List<ExamrecordView> selectOptionsNum(@Param("page")Page page,@Param("ew") QueryWrapper<ExamrecordEntity> wrapper);

}
