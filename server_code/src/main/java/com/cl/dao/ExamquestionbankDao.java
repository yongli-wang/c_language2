package com.cl.dao;

import com.cl.entity.ExamquestionbankEntity;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.ExamquestionbankView;


/**
 * 试题库管理
 * 
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
public interface ExamquestionbankDao extends BaseMapper<ExamquestionbankEntity> {
	
	List<ExamquestionbankView> selectListView(@Param("ew") QueryWrapper<ExamquestionbankEntity> wrapper);

	List<ExamquestionbankView> selectListView(@Param("page")Page page,@Param("ew") QueryWrapper<ExamquestionbankEntity> wrapper);
	
	ExamquestionbankView selectView(@Param("ew") QueryWrapper<ExamquestionbankEntity> wrapper);


}
